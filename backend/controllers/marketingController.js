import Marketing from '../models/Marketing.js';

export const getMarketingData = async (req, res) => {
  try {
    const data = await Marketing.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addMarketingData = async (req, res) => {
  try {
    const { name, value } = req.body;
    const newData = new Marketing({ name, value });
    await newData.save();
    res.status(201).json(newData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
