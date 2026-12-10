import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.HEAD || process.env.VERCEL_GIT_COMMIT_REF || "gh-pages";

export default defineConfig({
  branch,
  // The client ID is public (it ships in the admin bundle), so it can stay as a fallback.
  clientId:
    process.env.TINA_PUBLIC_CLIENT_ID || "22468546-c359-4bf1-99e7-d3cf8b6b6284",
  // Read-only content token: set TINA_TOKEN locally and as a GitHub Actions secret.
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "./",
  },
  media: {
    tina: {
      // mediaRoot: "",
      mediaRoot: "assets/images",
      // publicFolder: "./assets/images",
      publicFolder: "",
    },
  },
  schema: {
    collections: [
      {
        name: "service",
        label: "Services",
        path: "_services",
        fields: [
          {
            // Jekyll's _config.yml defaults already set this; kept so Tina doesn't drop it on save.
            type: "string",
            name: "layout",
            label: "Layout",
            ui: {
              component: "hidden",
            },
          },
          {
            type: "boolean",
            name: "active",
            label: "Active",
          },
          {
            type: "string",
            name: "name",
            label: "Name",
          },
          {
            type: "string",
            name: "permalink",
            label: "Permalink",
          },
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "description",
            label: "Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "frame_url",
            label: "Frame URL",
          },
          {
            type: "string",
            name: "services_tagline",
            nameOverride: "services-tagline",
            label: "Services Tagline",
          },
          {
            type: "string",
            name: "featured_case_study",
            label: "Featured case study",
            description:
              "File name of the case study to feature above the grid (e.g. addnaide-private-pay-pilot). Leave empty to show the list of titles instead.",
          },
          {
            type: "object",
            name: "tags",
            label: "Tags",
            list: true,
            ui: {
              // This allows the customization of the list item UI
              // Data can be accessed by item?.<Name of field>
              itemProps: (item) => {
                return { label: `${item?.name}` };
              },
            },
            fields: [
              {
                type: "string",
                name: "name",
                label: "Tag",
              },
            ],
          },
          {
            type: "number",
            name: "order",
            label: "Order Index",
          },
        ],
      },
      {
        name: "case_study",
        label: "Case Studies",
        path: "_case-studies",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "description",
            label: "Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "problem",
            label: "The Problem",
            description: "Plain text, shown in the problem card above the solutions.",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "role",
            label: "My Role",
            description: "Plain text, shown in the role card next to the services.",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "outcome",
            label: "Outcome",
            description: "Plain text, shown in the outcome section at the end.",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "object",
            name: "results",
            label: "Results",
            list: true,
            description:
              "Optional. Three or four short facts taken from the outcome, shown under the hero summary and again in the outcome section.",
            ui: {
              itemProps: (item) => {
                return { label: `${item?.figure} ${item?.label}` };
              },
            },
            fields: [
              {
                type: "string",
                name: "figure",
                label: "Figure",
                description: "The short, bold part, e.g. \"3 weeks\".",
              },
              {
                type: "string",
                name: "label",
                label: "Label",
                description: "What it measures, e.g. \"from kickoff to demo\".",
              },
            ],
          },
          {
            name: "cover_image",
            type: "image",
            label: "Cover Image",
            // upload images to same directory as content file
            uploadDir: () => "/case-studies/thumbnails/",
          },
          {
            name: "card_image",
            type: "image",
            label: "Card Image",
            description:
              "Optional. Replaces the cover image on the service page's case-study cards.",
            uploadDir: () => "/case-studies/thumbnails/",
          },
          {
            name: "illustration",
            type: "image",
            label: "Illustration",
            // upload images to same directory as content file
            uploadDir: () => "/case-studies/illustrations/",
          },
          {
            type: "string",
            name: "color",
            label: "Color",
            options: [
              {
                value: "gray",
                label: "Gray",
              },
              {
                value: "cool-gray",
                label: "Cool Gray",
              },
              {
                value: "red",
                label: "Red",
              },
              {
                value: "orange",
                label: "Orange",
              },
              {
                value: "green",
                label: "Green",
              },
              {
                value: "yellow",
                label: "Yellow",
              },
              {
                value: "blue",
                label: "Blue",
              },
              {
                value: "purple",
                label: "Purple",
              },
              {
                value: "violet",
                label: "Violet",
              },
            ],
          },
          {
            type: "string",
            name: "category",
            label: "Category",
            options: [
              {
                value: "product design",
                label: "Product Design",
              },
              {
                value: "branding",
                label: "Branding",
              },
              {
                value: "renders",
                label: "Renders",
              },
            ],
          },
          {
            type: "object",
            name: "services",
            label: "Services",
            list: true,
            ui: {
              // This allows the customization of the list item UI
              // Data can be accessed by item?.<Name of field>
              itemProps: (item) => {
                return { label: `${item?.name}` };
              },
            },
            fields: [
              {
                type: "string",
                name: "name",
                label: "Service",
              },
              {
                type: "string",
                name: "timeline",
                label: "Timeline",
              },
              {
                type: "object",
                name: "tags",
                label: "Tags",
                list: true,
                ui: {
                  // This allows the customization of the list item UI
                  // Data can be accessed by item?.<Name of field>
                  itemProps: (item) => {
                    return { label: `${item?.name}` };
                  },
                },
                fields: [
                  {
                    type: "string",
                    name: "name",
                    label: "Tag",
                  },
                ],
              },
            ],
          },
          {
            type: "string",
            name: "testimonial",
            label: "Testimonial",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "cite",
            label: "Cite",
          },
          {
            type: "string",
            name: "client_note",
            label: "Client note",
            description:
              "Optional hand-drawn note pointing at the client's name, e.g. what you did for them. Keep it to a few words.",
          },
          {
            type: "boolean",
            name: "testimonial_quote",
            label: "Testimonial is a real quote",
            description:
              "On for words quoted from the client; off shows the text as an 'About the client' panel.",
          },
          {
            type: "string",
            name: "icon",
            label: "Icon",
          },
          {
            type: "object",
            name: "tags",
            label: "Tags",
            list: true,
            ui: {
              // This allows the customization of the list item UI
              // Data can be accessed by item?.<Name of field>
              itemProps: (item) => {
                return { label: `${item?.name}` };
              },
            },
            fields: [
              {
                type: "string",
                name: "name",
                label: "Tag",
              },
            ],
          },
          {
            type: "string",
            name: "size",
            label: "Thumbnail Size",
            options: [
              {
                value: "small",
                label: "Small",
              },
              {
                value: "large",
                label: "Large",
              },
              {
                value: "featured",
                label: "Featured",
              },
            ],
          },
          {
            type: "string",
            name: "aspect",
            label: "Aspect Ratio",
            options: [
              {
                value: "wide",
                label: "Wide",
              },
              {
                value: "tall",
                label: "Tall",
              },
            ],
          },
          {
            type: "number",
            name: "grid_order",
            label: "Grid Order",
            description:
              "Optional. Position of this card in the service page's case-study grid (lower comes first).",
          },
          {
            type: "boolean",
            name: "visible",
            label: "Visible",
          },
          {
            type: "object",
            name: "solutions",
            label: "Solutions",
            list: true,
            ui: {
              // This allows the customization of the list item UI
              // Data can be accessed by item?.<Name of field>
              itemProps: (item) => {
                return { label: `${item?.title}` };
              },
            },
            fields: [
              {
                type: "string",
                name: "phase",
                label: "Phase",
                description:
                  "Optional. Groups solutions under a heading; a new heading starts wherever this changes.",
              },
              {
                type: "string",
                name: "title",
                label: "Title",
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: {
                  component: "textarea",
                },
              },
              {
                type: "image",
                name: "media",
                label: "Media",
                // upload images to same directory as content file
                uploadDir: () => "/case-studies/",

                // image file is sibling of content file
                // parse: (filename) => `./${filename}`,
              },
              {
                type: "string",
                name: "media_alt",
                label: "Media alt text",
                description:
                  "What the image shows, in a sentence, for screen readers. Falls back to the title.",
                ui: {
                  component: "textarea",
                },
              },
            ],
          },
        ],
      },
    ],
  },
});
