/* eslint-disable react/display-name */
import React, { useCallback } from "react"
import { Card, Select, Stack } from "@sanity/ui"
import { set, unset } from "sanity"

import { regionsData } from "@/utils/regionsData"

const SelectRegion = (props: any) => {
	const { elementProps, onChange, value = "" } = props

	const handleChange = useCallback(
		(event: { currentTarget: { value: any } }) => {
			const nextValue = event.currentTarget.value
			onChange(nextValue ? set(nextValue) : unset())
		},
		[onChange]
	)

	return (
		<Card padding={4}>
			<Stack>
				<Select
					onChange={handleChange}
					value={value}
					{...elementProps}
					fontSize={[2, 2, 3, 4]}
					padding={[3, 3, 4]}
					space={[3, 3, 4]}
				>
					<option>Seleccione una región</option>
					{regionsData.map((region) => (
						<option key={region.clave} value={region.clave}>
							{region.nombre}
						</option>
					))}
				</Select>
			</Stack>
		</Card>
	)
}

export default SelectRegion
