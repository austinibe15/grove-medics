const User = require('../models/User');
exports.createUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create user' });
  }
};

exports.saveOneSignalId = async (req, res) => {
  try {
    const { id } = req.params;
    const { playerId } = req.body;
    if (!playerId) return res.status(400).json({ error: 'playerId is required' });

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { onesignalPlayerId: playerId },
      { new: true }
    );
    if (!updatedUser) return res.status(404).json({ error: 'User not found' });
    res.json({ ok: true, user: updatedUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save OneSignal playerId' });
  }
};