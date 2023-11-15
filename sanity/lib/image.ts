import createImageUrlBuilder from "@sanity/image-url"

import { dataset, projectId } from "../env"
import { ImageLocal } from "../../types"

const imageBuilder = createImageUrlBuilder({
	projectId: projectId || "",
	dataset: dataset || "",
})

export const urlForImage = (source: ImageLocal) => {
	return imageBuilder?.image(source).auto("format").fit("max")
}


