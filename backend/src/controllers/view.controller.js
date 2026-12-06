import * as pasteService from "../services/paste.service.js";

import { pasteTemplate } from "../templates/paste.template.js";
import { errorTemplate } from "../templates/error.template.js";

export const viewPaste = async (req, res, next) => {
  try {
    const { id } = req.params;

    const homeUrl = process.env.FRONTEND_URL || "/";

    res.setHeader("Cache-Control", "no-store");

    res.setHeader("X-Content-Type-Options", "nosniff");

    res.setHeader("Referrer-Policy", "no-referrer");

    const paste = await pasteService.getPaste(id);

    if (!paste) {
      return res
        .status(404)
        .type("html")
        .send(errorTemplate(homeUrl));
    }

    return res
      .status(200)
      .type("html")
      .send(pasteTemplate(paste, homeUrl));

  } catch (error) {
    next(error);
  }
};