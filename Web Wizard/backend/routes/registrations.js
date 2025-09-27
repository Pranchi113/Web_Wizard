const express = require('express');
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get all registrations for current student
router.get('/my-registrations', auth, async (req, res) => {
  try {
    const registrations = await Registration.find({ student: req.user._id })
      .populate('event')
      .sort({ registrationDate: -1 });
    res.json(registrations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Register for an event
router.post('/register/:eventId', auth, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can register for events' });
    }

    const eventId = req.params.eventId;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if registration deadline has passed
    if (new Date() > event.registrationDeadline) {
      return res.status(400).json({ message: 'Registration deadline has passed' });
    }

    // Check if event is active
    if (event.status !== 'active') {
      return res.status(400).json({ message: 'Event is not available for registration' });
    }

    // Check if student is already registered or waitlisted
    const existingRegistration = await Registration.findOne({
      event: eventId,
      student: req.user._id,
    });

    if (existingRegistration) {
      return res.status(400).json({ message: 'You are already registered or waitlisted for this event' });
    }

    // Check current capacity
    if (event.registeredCount < event.capacity) {
      // Register the student
      const registration = new Registration({
        event: eventId,
        student: req.user._id,
        status: 'registered',
      });

      await registration.save();

      // Update event registered count
      await Event.findByIdAndUpdate(eventId, {
        $inc: { registeredCount: 1 },
      });

      await registration.populate('event');
      res.status(201).json({
        message: 'Successfully registered for the event',
        registration,
      });
    } else {
      // Add to waiting list
      const registration = new Registration({
        event: eventId,
        student: req.user._id,
        status: 'waitlisted',
        waitlistPosition: event.waitingListCount + 1,
      });

      await registration.save();

      // Update event waiting list count
      await Event.findByIdAndUpdate(eventId, {
        $inc: { waitingListCount: 1 },
      });

      await registration.populate('event');
      res.status(201).json({
        message: 'Event is full. You have been added to the waiting list',
        registration,
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel registration
router.delete('/cancel/:eventId', auth, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can cancel registrations' });
    }

    const eventId = req.params.eventId;
    const registration = await Registration.findOne({
      event: eventId,
      student: req.user._id,
    });

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    await Registration.findByIdAndDelete(registration._id);

    if (registration.status === 'registered') {
      // Update event registered count
      await Event.findByIdAndUpdate(eventId, {
        $inc: { registeredCount: -1 },
      });

      // Check if there are people on waiting list
      const waitingListRegistration = await Registration.findOne({
        event: eventId,
        status: 'waitlisted',
      }).sort({ waitlistPosition: 1 });

      if (waitingListRegistration) {
        // Move the first person from waiting list to registered
        waitingListRegistration.status = 'registered';
        await waitingListRegistration.save();

        await Event.findByIdAndUpdate(eventId, {
          $inc: { registeredCount: 1, waitingListCount: -1 },
        });
      }
    } else if (registration.status === 'waitlisted') {
      // Update event waiting list count and reorder positions
      await Event.findByIdAndUpdate(eventId, {
        $inc: { waitingListCount: -1 },
      });

      // Reorder waiting list positions
      await Registration.updateMany(
        {
          event: eventId,
          status: 'waitlisted',
          waitlistPosition: { $gt: registration.waitlistPosition },
        },
        { $inc: { waitlistPosition: -1 } }
      );
    }

    res.json({ message: 'Registration cancelled successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get participants and waiting list for an event (admin only)
router.get('/event/:eventId', async (req, res) => {
  try {
    const eventId = req.params.eventId;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const registrations = await Registration.find({ event: eventId })
      .populate('student', 'name email studentId')
      .sort({ registrationDate: 1 });

    const participants = registrations.filter(r => r.status === 'registered');
    const waitingList = registrations.filter(r => r.status === 'waitlisted');

    res.json({
      event: {
        title: event.title,
        capacity: event.capacity,
        registeredCount: event.registeredCount,
        waitingListCount: event.waitingListCount,
      },
      participants,
      waitingList,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
