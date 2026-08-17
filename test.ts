#!/usr/bin/env -S deno test --allow-read
import { assert } from "jsr:@std/assert";
import browserslist from "npm:browserslist";

import config from "./index.cjs";

Deno.test("includes everything from 'defaults'", () => {
	const defaults = new Set(browserslist("defaults"));
	const thisConfig = new Set(browserslist(config));

	for (const browser of defaults) {
		assert(thisConfig.has(browser), `Our config is missing ${browser}`);
	}
});
