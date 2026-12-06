import { createPasteSchema } from "../validators/paste.validator.js";
import * as pasteService from "../services/paste.service.js";

// CREATE PASTE
export const createPaste = async (req, res, next) => {
  try {
    const validation = createPasteSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        error: "Invalid request data",
        details: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    const paste = await pasteService.createPaste(
      validation.data
    );

    const baseUrl =
      process.env.BASE_URL ||
      `${req.protocol}://${req.get("host")}`;

    return res.status(201).json({
      id: paste.id,
      url: `${baseUrl.replace(/\/+$/, "")}/p/${paste.id}`,
    });
  } catch (error) {
    next(error);
  }
};

// RETRIEVE PASTE
export const getPaste = async (req, res, next) => {
  try {
    const { id } = req.params;

    const paste = await pasteService.getPaste(id);

    if (!paste) {
      return res.status(404).json({
        error: "Paste not found or expired",
      });
    }

    return res.status(200).json(paste);
  } catch (error) {
    next(error);
  }
};