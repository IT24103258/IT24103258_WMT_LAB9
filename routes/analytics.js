router.get('/total-spent/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({ error: 'Invalid student ID' });
    }

    const result = await Order.aggregate([
      { $match: { student: new mongoose.Types.ObjectId(studentId) } },
      { $group: { _id: '$student', totalSpent: { $sum: '$totalPrice' } } }
    ]);

    const totalSpent = result.length > 0 ? result[0].totalSpent : 0;

    res.json({ studentId, totalSpent });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});