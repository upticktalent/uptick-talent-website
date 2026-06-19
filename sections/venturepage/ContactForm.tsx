/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import Image from 'next/image';
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useMutation } from '@tanstack/react-query';

const ContactForm = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    // const googleScriptURL: any = process.env.NEXT_PUBLIC_VENTURE_SCRIPT_LINK || "";
    const googleScriptURL: string = "https://script.google.com/macros/s/AKfycbwGv_uW-LlW70vQXtdu3VIR3lt3pNonhAh0gQOqAZJSaM7Xse70Cq16aBo4s54R8lHIuA/exec";
    console.log("Google Script URL:", googleScriptURL);

    const submitForm = async (formAppData: any) => {
        try {
            const response = await fetch(`https://script.google.com/macros/s/AKfycbyI0vcaafItG4lkzjix15dypkF5TU9gQOL3Y74MlySKDXLgUNzTS65qGzSv5IFc16u1tg/exec`, {
                method: "POST",
                mode: "no-cors",
                body: JSON.stringify(formAppData),
                headers: {
                    "Content-Type": "application/json",
                },
            });


            await response.text();
            formik.resetForm();


            return await response.text();
        } catch (error) {
            console.log(error);
        }
    };

    const { mutate, isPending } = useMutation({
        mutationFn: submitForm,
        onSuccess: () => {
            formik.resetForm();
            setSuccessMessage("Form submitted successfully!");

            setTimeout(() => {
                setSuccessMessage(null);
            }, 4000);
        },
        onError: (error) => {
            alert("There was an error submitting the form.");
        },
    });


    const formik = useFormik({
        initialValues: {
            username: '',
            email: '',
            phoneNumber: '',
            projectLink: '',
            businessDescription: '',
            vision: '',
            commitment: '',
            confirmAvailability: false,
        },
        validationSchema: Yup.object({
            username: Yup.string().required('Name is required'),
            email: Yup.string().email('Invalid email').required('Email is required'),
            phoneNumber: Yup.string().required('Phone number is required').min(11, 'Phone number must be 11 characters long or more'),
            projectLink: Yup.string().url('Enter a valid URL').optional(),
            businessDescription: Yup.string().required('Please describe your business'),
            vision: Yup.string().required('Please describe your vision'),
            commitment: Yup.string().required('Please select a payment option'),
            confirmAvailability: Yup.boolean().oneOf([true], 'Confirmation is required'),
        }),
        onSubmit: async (values) => {
            try {
                const formAppData = {
                    date: new Date().toUTCString(),
                    username: values.username,
                    email: values.email,
                    phoneNumber: values.phoneNumber,
                    projectLink: values.projectLink || 'N/A',
                    businessDescription: values.businessDescription,
                    vision: values.vision || 'N/A',
                    commitment: values.commitment || 'N/A',
                    confirmAvailability: values.confirmAvailability ? 'Yes' : 'No',
                }

                mutate(formAppData);

            } catch (error) {
                console.error("Error submitting form:", error);
            }
        },
    });

    return (
        <section id="contact" className='py-20 relative z-20'>
            {successMessage && (
                <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-3 rounded-md shadow-md z-50 animate-fade-in">
                    {successMessage}
                </div>
            )}

            <div className='mx-auto max-w-[1300px] w-11/12'>
                <div className='flex items-center justify-center'>
                    <div className='w-[456px] text-center'>
                        <h2 className='text-[30px] lg:text-[40px] font-semibold text-[#fafafa]'>
                            {"Let's"} Get Started
                        </h2>
                        <p className="mt-2 text-[#FAFAFAD9] text-sm lg:text-[20px] leading-[30px] font-medium">

                            Share your idea and take the first step toward joining the program.
                        </p>
                    </div>
                </div>

                <div className='mt-10 lg:mt-20 flex items-center justify-center'>
                    <form
                        onSubmit={formik.handleSubmit}
                        className='lg:w-[905px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-6 gap-y-12'
                    >
                        <div className='lg:col-span-1 col-span-2'>
                            <label className='flex items-center space-x-2 text-[#fafafa]'>
                                <span className="text-[20px] font-medium">Name</span>
                                <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                            </label>

                            <input
                                type="text"
                                name="username"
                                placeholder='John'
                                onChange={formik.handleChange}
                                value={formik.values.username}
                                className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            />

                            {formik.touched.username && formik.errors.username && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.username}</p>
                            )}
                        </div>

                        <div className="lg:col-span-1 col-span-2">
                            <label className='flex items-center space-x-2 text-[#fafafa]'>
                                <span className="text-[20px] font-medium">Email</span>
                                <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder='john@gmail.com'
                                onChange={formik.handleChange}
                                value={formik.values.email}
                                className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            />

                            {formik.touched.email && formik.errors.email && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
                            )}
                        </div>

                        <div className="lg:col-span-2 col-span-2">
                            <label className='flex items-center space-x-2 text-[#fafafa]'>
                                <span className="text-[20px] font-medium">Phone Number</span>
                                <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                            </label>

                            <input
                                type="text"
                                name="phoneNumber"
                                placeholder='+234 123 456 7890'
                                onChange={formik.handleChange}
                                value={formik.values.phoneNumber}
                                className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            />

                            {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.phoneNumber}</p>
                            )}
                        </div>

                        <div className="col-span-2 ">
                            <label className=' text-white text-[22px]'>
                                <span>Current Project/Company Link</span>
                            </label>

                            <input
                                type="text"
                                name="projectLink"
                                placeholder='https://example.com'
                                onChange={formik.handleChange}
                                value={formik.values.projectLink}
                                className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            />

                            {formik.touched.projectLink && formik.errors.projectLink && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.projectLink}</p>
                            )}
                        </div>

                        <div className="col-span-2 ">
                            <label className='flex items-center space-x-2 text-[#fafafa]'>
                                <span className="text-[20px] font-medium">Describe your business (current products or services)</span>
                                <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                            </label>

                            <textarea
                                name="businessDescription"
                                onChange={formik.handleChange}
                                value={formik.values.businessDescription}
                                rows={4}
                                cols={4}
                                placeholder='Message...'
                                className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            ></textarea>

                            {formik.touched.businessDescription && formik.errors.businessDescription && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.businessDescription}</p>
                            )}
                        </div>

                        <div className="col-span-2 ">
                            <label className='flex items-center space-x-2 text-[#fafafa]'>
                                <span className="text-[20px] font-medium">
                                    Describe your vision and how Uptick Talent can support you in building your dreams
                                </span>
                                <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                            </label>

                            <textarea
                                rows={4}
                                cols={4}
                                name="vision"
                                onChange={formik.handleChange}
                                value={formik.values.vision}
                                placeholder='Message...'
                                className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            ></textarea>
                            {formik.touched.vision && formik.errors.vision && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.vision}</p>
                            )}
                        </div>

                        <div className="col-span-2 space-y-3">
                            {["Full $500 upfront", "$600 at 3 Instalment"].map((value) => (
                                <div key={value}>
                                    <input
                                        type="radio"
                                        name="commitment"
                                        value={value}
                                        checked={formik.values.commitment === value}
                                        onChange={formik.handleChange}
                                    />
                                    <label className='pl-2 text-[#C3C5CC] capitalize'>{value}</label>
                                </div>
                            ))}

                            {formik.touched.commitment && formik.errors.commitment && (
                                <p className="text-red-500 text-sm">{formik.errors.commitment}</p>
                            )}
                        </div>

                        <div className="col-span-2">
                            <input
                                type="checkbox"
                                name="confirmAvailability"
                                id="confirmAvailability"
                                checked={formik.values.confirmAvailability}
                                onChange={formik.handleChange}
                            />
                            <label className='pl-2 text-[#C3C5CC] capitalize'>
                                I confirm my ability to commit to a 4-month program starting August.
                            </label>

                            {formik.touched.confirmAvailability && formik.errors.confirmAvailability && (
                                <p className="text-red-500 text-sm">{formik.errors.confirmAvailability}</p>
                            )}
                        </div>

                        <div className="col-span-2">
                            <button disabled={isPending} type='submit' className="lg:w-fit w-full h-fit bg-[linear-gradient(to_right,_#477bff,_#2b4a99)] rounded-[12px] from-[#477bff] to-[#2b4a99] px-5 py-[14.5px] text-white ">
                                <span>{isPending ? "Submitting" : "Apply Now"}</span>
                            </button>
                        </div>
                    </form>
                </div>

            </div>
        </section>
    )
}

export default ContactForm