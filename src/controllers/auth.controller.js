import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;
    const user = new User({ name, email, password });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "changeme", { expiresIn: "1d" });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
}

export async function login(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Usuario no encontrado' });

    const valid = await user.comparePassword(password);
    if (!valid) return res.status(401).json({ message: 'Contraseña incorrecta' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'changeme', { expiresIn: '1d' });
    res.json({ token });
}

export async function profile(req, res) {
    const user = await User.findById(req.userId).select('name email');
    res.json(user);
}