// Lets `node --test` import the site's .tsx components so tests can render them.
import { register } from "node:module";

register("./tsx-loader.mjs", import.meta.url);
