"use client"

import { useRef, useState } from "react"
import * as z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form"
import { toast } from "react-hot-toast"
import { SocialIcon } from "react-social-icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import ReCAPTCHA from "react-google-recaptcha"

import { Contact, Header } from "../../../../../../types"

import { client } from "../../../../../../sanity/lib/client"

import { validateEmail } from "../../../../../utils/utils"

const formSchema = z.object({
	name: z
		.string({
			required_error: "El nombre es obligatorio",
		})
		.min(2, { message: "El nombre debe tener al menos 2 letras." }),
	tel: z
		.string({
			required_error: "El teléfono es obligatorio",
		})
		.min(10, { message: "El teléfono debe tener  10 numeros." })
		.max(10, { message: "El teléfono debe tener 10 numeros." }),
	email: z.string().optional(),
	dateOfEvent: z.string(),
	timeOfEvent: z.string(),
})

type LandingValues = z.infer<typeof formSchema>

type Props = {
	data: Header
	region?: string
	city?: string
	contact?: Contact
}

export function LandingForm({ data, region, city, contact }: Props) {
	// 1. Define your form.

	const urlWhatsapp = contact?.message !== ""
		? `https://wa.me/52${contact?.tel}/?text=${contact?.message}`
		: `https://wa.me/52${contact?.tel}/?text=Informes de sus servicios de la ciudad ${city}, ${region}`

	const defaultValues = {
		name: "",
		tel: "",
		email: "",
		dateOfEvent: "",
		timeOfEvent: "",
	}
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues,
	})

	const isLoading = form.formState.isSubmitting

	// 2. Define a submit handler.

	const [dataLead, setDataLead] = useState({})
	let toastId: any
	async function onSubmit(values: LandingValues) {
		toastId = toast.loading("Enviando correo...")
		setLoading(true)

		if (values.email !== "") {
			const emailValid = validateEmail(values?.email as string)

			if (!emailValid) {
				toast.dismiss(toastId)
				toast.error("Correo invalido, favor de corregir.")
				setLoading(false)

				return
			}
		}

		setDataLead({
			...values,
		})

		recaptchaRef?.current?.execute()
		toast.dismiss(toastId)
	}

	const saveDataAndSendEmail = async (values: LandingValues) => {
		toastId = toast.loading("Enviando correo...")

		const doc = {
			_type: "leadSchema",
			name: values.name,
			tel: values.tel,
			email: values.email,
			date: values.dateOfEvent,
			time: values.timeOfEvent,
			status: ["Prospecto"],
			region: region || "PUE",
			city: city || "Puebla",
		}

		const getLead = await client.fetch(
			`*[_type == "leadSchema" && (email == $emailF || tel == $telF)][0]`,
			{
				emailF: values.email,
				telF: values.tel,
			}
		)

		let getNewOrUpdatedLead

		if (!getLead) {
			getNewOrUpdatedLead = await client.create(doc as any)
		} else {
			const note = [
				{
					style: "normal",
					_key: "4880b347ca12",
					markDefs: [],
					children: [
						{
							_key: "206ece9dabe5",
							_type: "span",
							marks: [],
							text: "Prospecto ya habia mandado mensaje...",
						},
					],
					_type: "block",
				},
			]

			getNewOrUpdatedLead = client
				.patch(getLead._id) // Document ID to patch
				.set({ note }) // Shallow merge
				.commit() // Perform the patch and return a promise
				.then(() => {
					console.log("Hurray, the lead is updated! New document:")
				})
				.catch((err) => {
					console.error("Oh no, the update failed: ", err.message)
					setLoading(false)
				})
		}

		if (getNewOrUpdatedLead) {
			try {
				const response = await fetch("/api/email/send-email", {
					method: "POST",
					body: JSON.stringify({
						...values,
						region: region || "PUE",
						city: city || "Puebla",
					}),
				})
				toast.dismiss(toastId)

				const dataResponse = await response.json()

				toast.success(dataResponse.message || "ok")
				form.reset()
			} catch (error) {
				toast.error("No se pudo enviar el correo, favor de intentar más tarde.")
			} finally {
				form.reset()
				setLoading(false)
			}
		}
	}
	const recaptchaRef = useRef<ReCAPTCHA>(null)
	const [loading, setLoading] = useState<boolean>(false)

	async function onReCAPTCHAChange(token: string | null) {
		// Server function to verify captcha
		toastId = toast.loading("Enviando correo...")

		try {
			const verifyCaptcha = await fetch("/api/register", {
				method: "POST",
				body: JSON.stringify({ token }),
			})

			const verify = await verifyCaptcha.json()

			if (verify) {
				console.log("Verified captcha", token)
				toast.dismiss(toastId)

				saveDataAndSendEmail(dataLead as LandingValues)
				//setLoading(false)
			}
		} catch (error) {
			toast.error("Algo paso, favor de intentar más tarde.")
		} finally {
			setDataLead({})
		}

		// verifyCaptcha(token)
		// 	.then(() => {

		// 	})
		// 	.catch(() => {
		// 		toast.error("Algo paso, favor de intentar más tarde.")
		// 		console.log("Failed captcha")
		// 	})
		// 	.finally(() => {
		// 		setDataLead({})
		// 		setLoading(false)
		// 	})
	}

	return (
		<div className="bg-slate-50/70 md:bg-slate-50/90 p-10 rounded-3xl ">
			<h2 className="text-center text-2xl text-mariachon_red font-bold mb-4">
				{data?.form?.title}
			</h2>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-4 w-full"
				>
					<ReCAPTCHA
						ref={recaptchaRef}
						size="invisible"
						sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY as string}
						onChange={onReCAPTCHAChange}
					/>
					<div className="flex flex-row justify-center items-center md:gap-2  gap-1 ">
						<div className="w-1/2">
							<FormField
								control={form.control}
								name="dateOfEvent"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-black/50 ">Fecha</FormLabel>
										<FormControl>
											<Input
												type="date"
												placeholder="Fecha del evento"
												{...field}
												disabled={isLoading || loading}
											/>
										</FormControl>

										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						<div className="w-1/2">
							<FormField
								control={form.control}
								name="timeOfEvent"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-black/50">Hora</FormLabel>
										<FormControl>
											<Input
												type="time"
												placeholder="Hora del evento"
												{...field}
												disabled={isLoading || loading}
											/>
										</FormControl>

										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</div>
					<FormField
						control={form.control}
						name="name"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-black/50 hidden md:flex">
									Nombre completo
								</FormLabel>
								<FormControl>
									<Input
										placeholder="Nombre completo"
										{...field}
										disabled={isLoading || loading}
									/>
								</FormControl>
								{/* <FormDescription>
									This is your public display name.
								</FormDescription> */}
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name="tel"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-black/50 hidden md:flex">
									Teléfono
								</FormLabel>
								<FormControl>
									<Input
										placeholder="Teléfono"
										{...field}
										disabled={isLoading || loading}
									/>
								</FormControl>
								{/* <FormDescription>
									This is your public display name.
								</FormDescription> */}
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name="email"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-black/50 hidden md:flex">
									Email
								</FormLabel>
								<FormControl>
									<Input
										placeholder="Correo electrónico, opcional"
										{...field}
										disabled={isLoading || loading}
									/>
								</FormControl>

								<FormMessage />
							</FormItem>
						)}
					/>

					<Button
						className="inline-block w-full rounded-xl"
						variant={"mariachon"}
						size={"lg"}
						type="submit"
						disabled={isLoading || loading}
					>
						{data?.form?.button}
					</Button>

					<Separator />

					<div className="flex flex-row justify-center items-center  gap-2 ">
						<p className="text-mariachon_red font-bold">Mensaje directo: </p>
						<SocialIcon
							url={urlWhatsapp || ""}
							fgColor="gray"
							bgColor="transparent"
							style={{ height: 70, width: 70 }}
							network="whatsapp"
							target="_blank"
						/>
					</div>
				</form>
			</Form>
			<p className="text-[10px] text-center text-black/90 mt-4">
				{data?.form?.cover
					? data?.form?.cover
					: `Covertura en la ciudad de ${city}, ${region}`}
			</p>
		</div>
	)
}
