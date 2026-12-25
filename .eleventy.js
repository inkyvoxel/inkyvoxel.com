import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import siteData from "./src/_data/site.json" with { type: "json" };

export default function (eleventyConfig) {
	// Post dates are UTC midnight, so format in UTC whatever the build machine's zone.
	eleventyConfig.addFilter("readableDate", (dateObj) =>
		dateObj
			.toLocaleDateString("en-GB", {
				day: "2-digit",
				month: "long",
				year: "numeric",
				timeZone: "UTC",
			})
			.replace(/ (\d{4})$/, ", $1"),
	);

	eleventyConfig.addFilter("isoDate", (dateObj) => dateObj.toISOString());

	// Sorted names of every tag used by a post, without the internal "post" tag.
	eleventyConfig.addCollection("tagList", (collectionApi) => {
		const tags = collectionApi
			.getFilteredByTag("post")
			.flatMap((post) => post.data.tags);
		return [...new Set(tags)].filter((tag) => tag !== "post").sort();
	});

	eleventyConfig.addPassthroughCopy({
		"./src/robots.txt": "/robots.txt",
		"./src/assets": "/assets",
		"./src/_headers": "_headers",
	});

	eleventyConfig.addPlugin(feedPlugin, {
		type: "atom",
		outputPath: "/feed.atom",
		collection: {
			name: "post",
			limit: 10,
		},
		metadata: {
			language: "en",
			title: siteData.title,
			subtitle: siteData.description,
			base: siteData.url,
			author: {
				name: "Mark Brady",
				email: "hello@inkyvoxel.com",
			},
		},
	});

	return {
		dir: {
			input: "src",
		},
	};
}
