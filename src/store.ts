import { create } from "@restate/core";

export const { useAppState, useSelector, useNext, store } = create({
  state: {
    user: {
      name: "Anonymous",
      count: 0,
    },
  },
});
