type Props = {
	params: {
		region: string
		city: string
	}
	children: React.ReactNode
}

const LadingLayout = ({ params, children }: Props) => {
	return <>{children}</>
}

export default LadingLayout
