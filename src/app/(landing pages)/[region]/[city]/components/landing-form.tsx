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

	const urlWhatsapp = contact?.message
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

	const pendingValues = useRef<LandingValues | null>(null)

	async function onSubmit(values: LandingValues) {
		if (values.email !== "") {
			const emailValid = validateEmail(values?.email as string)

			if (!emailValid) {
				toast.error("Correo invalido, favor de corregir.")

				return
			}
		}

		pendingValues.current = values
		setLoading(true)
		recaptchaRef?.current?.execute()
	}

	const saveDataAndSendEmail = async (values: LandingValues) => {
		const toastId = toast.loading("Enviando correo...")

		try {
			const leadResponse = await fetch("/api/leads", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					...values,
					region: region || "PUE",
					city: city || "Puebla",
				}),
			})

			if (!leadResponse.ok) {
				throw new Error("No se pudo guardar el lead")
			}

			const response = await fetch("/api/email/send-email", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					...values,
					region: region || "PUE",
					city: city || "Puebla",
				}),
			})

			const dataResponse = await response.json().catch(() => ({}))

			if (!response.ok) {
				throw new Error(dataResponse?.message || "No se pudo enviar el correo")
			}

			toast.dismiss(toastId)
			toast.success(dataResponse.message || "Información enviada correctamente.")
			form.reset()
		} catch {
			toast.dismiss(toastId)
			toast.error("No se pudo enviar la información, favor de intentar más tarde.")
		} finally {
			setLoading(false)
		}
	}
	const recaptchaRef = useRef<ReCAPTCHA>(null)
	const [loading, setLoading] = useState<boolean>(false)

	async function onReCAPTCHAChange(token: string | null) {
		if (!token) {
			setLoading(false)
			toast.error("No se pudo validar el captcha, favor de intentar de nuevo.")
			return
		}

		const toastId = toast.loading("Enviando correo...")

		try {
			const verifyCaptcha = await fetch("/api/register", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ token }),
			})

			const verify = await verifyCaptcha.json().catch(() => ({}))

			if (!verify?.success) {
				throw new Error("captcha_failed")
			}

			const values = pendingValues.current
			pendingValues.current = null
			toast.dismiss(toastId)

			if (values) {
				await saveDataAndSendEmail(values)
			} else {
				setLoading(false)
			}
		} catch {
			toast.dismiss(toastId)
			toast.error("Algo paso, favor de intentar más tarde.")
			setLoading(false)
		}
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
						onErrored={() => {
							setLoading(false)
							toast.error(
								"No se pudo cargar el captcha, favor de intentar de nuevo."
							)
						}}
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
					: `Cobertura en la ciudad de ${city}, ${region}`}
			</p>
		</div>
	)
}
