"use client";

import { useEffect } from "react";
import Userback from "@userback/widget";

const UserbackWidget = () => {
  const name = "mainakkarmakar";
  const email = "hello@gmail.com";

  useEffect(() => {
    // Access token for embedding the Userback widget (not the API token).
    // Provide it later via NEXT_PUBLIC_USERBACK_TOKEN in your .env file.
    const token = process.env.NEXT_PUBLIC_USERBACK_TOKEN;

    if (!token) {
      // No token configured yet — skip loading so the app keeps working.
      return;
    }

    let instance: Awaited<ReturnType<typeof Userback>> | undefined;

    // Identify the user so feedback is attributed to their name and email.
    const options = {
      user_data: {
        id: email,
        info: {
          name,
          email,
        },
      },
    };

    Userback(token, options)
      .then((userback_instance) => {
        instance = userback_instance;
      })
      .catch((err) => {
        // Bad/expired token or account/project issue — don't crash the app.
        console.error("Userback widget failed to load:", err);
      });

    return () => {
      instance?.destroy?.();
    };
  }, []);

  return null;
};

export default UserbackWidget;
