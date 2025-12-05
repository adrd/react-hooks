import { useEffect, useId, useRef, useState } from 'react'
import * as ReactDOM from 'react-dom/client'
import VanillaTilt from 'vanilla-tilt'

function Field({
	label,
	id,
	...inputProps
}: {
	label: string
} & React.InputHTMLAttributes<HTMLInputElement>) {
	console.log(`Field component start executing...`);

	// 🐨 create a generatedId using useId
	const generatedId: string = useId();

	console.log(`generatedId = ${generatedId}`)

	console.log(`inputProps = ${Object.entries(inputProps)}`)

	// 🐨 create an id that defaults to inputProps.id and falls back to the generatedId
	// id = id || generatedId;
	id ??= generatedId;

	console.log(`id = ${id}`)

	return (
		<div>
			{/* 🐨 add htmlFor on the label and set it to the id */}
			<label htmlFor={id}>{label}</label>
			{/* 🐨 add an id prop here */}
			<input id={id} {...inputProps} />
		</div>
	)
}

interface HTMLVanillaTiltElement extends HTMLDivElement {
	vanillaTilt: VanillaTilt
}

function Tilt({
	children,
	max = 25,
	speed = 400,
	glare = true,
	maxGlare = 0.5,
}: {
	children: React.ReactNode
	max?: number
	speed?: number
	glare?: boolean
	maxGlare?: number
}) {
	const tiltRef = useRef<HTMLVanillaTiltElement>(null)

	useEffect(() => {
		const { current: tiltNode } = tiltRef
		if (tiltNode === null) return
		const vanillaTiltOptions = {
			max,
			speed,
			glare,
			'max-glare': maxGlare,
		}
		VanillaTilt.init(tiltNode, vanillaTiltOptions)
		return () => tiltNode.vanillaTilt.destroy()
	}, [glare, max, maxGlare, speed])

	return (
		<div ref={tiltRef} className="tilt-root">
			<div className="tilt-child">{children}</div>
		</div>
	)
}

function App() {
	const [count, setCount] = useState(0)
	const [options, setOptions] = useState({
		max: 25,
		speed: 400,
		glare: true,
		maxGlare: 0.5,
	})
	return (
		<div className="app">
			<form
				onSubmit={e => e.preventDefault()}
				onChange={event => {
					const formData = new FormData(event.currentTarget)
					setOptions({
						max: formData.get('max') as any,
						speed: formData.get('speed') as any,
						glare: formData.get('glare') === 'on',
						maxGlare: formData.get('maxGlare') as any,
					})
				}}
			>
				<Field id="input-id" label="Max" name="max" type="number" defaultValue={25} />
				<Field
					label="Glare"
					name="glare"
					type="checkbox"
					defaultChecked={true}
				/>
				<div>
					<label>
						<input name="glare" type="checkbox" defaultChecked />
						Glare
					</label>
				</div>
				<Field
					label="Max Glare"
					name="maxGlare"
					type="number"
					defaultValue={0.5}
				/>
			</form>
			<br />
			<Tilt {...options}>
				<div className="totally-centered">
					<button className="count-button" onClick={() => setCount(c => c + 1)}>
						{count}
					</button>
				</div>
			</Tilt>
		</div>
	)
}

const rootEl = document.createElement('div')
document.body.append(rootEl)
ReactDOM.createRoot(rootEl, { identifierPrefix: 'tilt-root-' }).render(<App />)
