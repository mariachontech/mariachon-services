/* eslint-disable react/display-name */
import React, { useCallback, useEffect, useState } from "react"
import { Card, Select, Stack } from "@sanity/ui"
import { set, unset } from "sanity"

import { regionsCity } from "@/utils/regionsData"
import { regionsData } from "@/utils/regionsData"

const SelectCity = (props) => {
	const { elementProps, onChange, value = "", schemaType } = props

	const [region, setregion] = useState(
		document.getElementById("region")?.value || ""
	)
	const handleChange = useCallback(
		(event) => {
			const nextValue = event.currentTarget.value
			onChange(nextValue ? set(nextValue) : unset())
		},
		[onChange]
	)

	useEffect(() => {
		setregion(document.getElementById("region")?.value)
	}, [document.getElementById("region")?.value])

	const convertRegion = (region) => {
		const arr = region.split(" ")

		//loop through each element of the array and capitalize the first letter.

		for (var i = 0; i < arr.length; i++) {
			arr[i] = arr[i].charAt(0) + arr[i].slice(1).toLowerCase()
		}

		//Join all the elements of the array back into a string
		//using a blankspace as a separator
		const str2 = arr.join(" ")

		return str2
	}

	return (
		<Card padding={4}>
			<Stack>
				{region === "Seleccione una región" ? (
					"Seleccionar una región"
				) : (
					<Select
						onChange={handleChange}
						value={value}
						{...elementProps}
						fontSize={[2, 2, 3, 4]}
						padding={[3, 3, 4]}
						space={[3, 3, 4]}
					>
						<option>Seleccione una región</option>
						{regionsCity[
							convertRegion(
								regionsData.find((reg) => reg.clave == region)?.nombre || ""
							)
						]?.map((city) => (
							<option key={city}>{city}</option>
						))}
					</Select>
				)}
			</Stack>
		</Card>
	)
}

export default SelectCity
