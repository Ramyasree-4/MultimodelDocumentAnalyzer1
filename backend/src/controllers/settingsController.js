import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Document from "../models/Document.js";
import Analysis from "../models/Analysis.js";
import Chat from "../models/Chat.js";

export async function updateSettings(req, res, next) {
  try {
    const { name, password, theme } = req.body;
    const updates = {};

    if (name) updates.name = name.trim();
    if (theme && ["light", "dark", "system"].includes(theme)) updates.theme = theme;
    if (password) {
      if (password.length < 8) {
        return res.status(400).json({ message: "Password must be at least 8 characters." });
      }
      updates.password = await bcrypt.hash(password, 12);
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
    res.json({ user: user.toSafeObject() });
  } catch (error) {
    next(error);
  }
}

export async function deleteAccount(req, res, next) {
  try {
    const documents = await Document.find({ userId: req.user._id }).select("_id");
    const ids = documents.map((document) => document._id);
    await Promise.all([
      Analysis.deleteMany({ documentId: { $in: ids } }),
      Chat.deleteMany({ userId: req.user._id }),
      Document.deleteMany({ userId: req.user._id }),
      User.deleteOne({ _id: req.user._id })
    ]);
    res.json({ message: "Account deleted." });
  } catch (error) {
    next(error);
  }
}
