/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import Image from 'next/image';
import React, { useState } from 'react';
import ProductDesignForm from './ProductDesignForm';
import ProductManagementForm from './ProductManagementForm';
import Button from '../Button';
import * as Yup from 'yup';
import FrontendForm from './FrontendForm';
import BackendForm from './BackendForm';
import FullStackForm from './FullStackForm';
import MobileForm from './MobileForm';
import Snackbar from '@mui/material/Snackbar';


const baseSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Required'),
    firstName: Yup.string().required('Required'),
    lastName: Yup.string().required('Required'),
    phoneNumber: Yup.string().required('Required'),
    city: Yup.string().required('Required'),
    stack: Yup.string().required('Required'),
});

const productDesignSchema = Yup.object().shape({
    // designExperience: Yup.string().required('Required'),
    designProficiency: Yup.string().required('Required'),
    portfolioLink: Yup.string().url('Invalid URL').required('Required'),
    careerGoals: Yup.string().required('Required'),
    commitment: Yup.string().required('Required'),
    referralSource: Yup.string().required('Required'),
});

const productManagementSchema = Yup.object().shape({
    managementExperience: Yup.string().required('Required'),
    portfolioLink: Yup.string().url('Invalid URL').required('Required'),
    careerGoals: Yup.string().required('Required'),
    commitment: Yup.string().required('Required'),
    referralSource: Yup.string().required('Required'),
});

export const getValidationSchema = (selectedStack: string) => {
    let schema = baseSchema;

    if (selectedStack === 'product-design') {
        schema = schema.concat(productDesignSchema);
    } else if (selectedStack === 'product-management') {
        schema = schema.concat(productManagementSchema);
    }

    return schema;
};

const UptickApplicationForm = () => {
    const [open, setOpen] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});


    const handleClick = () => {
        setOpen(true);
    };

    const handleClose = (event: any, reason: any) => {
        if (reason === 'clickaway') {
            return;
        }

        setOpen(false);
    };
    const [selectedStack, setSelectedStack] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [formData, setFormData] = useState<any>({
        email: '',
        firstName: '',
        lastName: '',
        phoneNumber: '',
        city: '',
        stack: '',
        frontendTools: [],
        frontendToolsOther: '',
        backendTools: [],
        backendToolsOther: '',
        fullstackTools: [],     
        fullstackToolsOther: '',
        mobileTools: [],
        mobileToolsOther: '',
        referralSource: "",
        referralSourceOther: "",
    });
    


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleStackChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSelectedStack(value);
        setFormData((prev: any) => ({
            ...prev,
            stack: value
        }));
    };


    const handleSubmit = async (e: any) => {
        e.preventDefault();

        const googleScriptURL = "https://script.google.com/macros/s/AKfycbwHLKhgNuXsFE4Hr-1hzelREVZ9D6Mb8BjKuw8L-YHSk_XC4KkkbC5vw_wJJy6q53qxNw/exec";       

        const formAppData: any = {
            date: new Date().toUTCString(),
            email: formData.email,
            firstName: formData.firstName,
            lastName: formData.lastName,
            phoneNumber: formData.phoneNumber,
            city: formData.city,
            stack: selectedStack,
            designProficiency: formData.designProficiency || "N/A",
            portfolioLink: formData.portfolioLink || "N/A",
            careerGoals: formData.careerGoals || "N/A",
            commitment: formData.commitment || "N/A",
            referralSource: formData.referralSource || "N/A",
            frontendTools: formData.frontendTools.join(", ") || "N/A",
            frontendToolsOther: formData.frontendToolsOther || "N/A",
            backendTools: formData.backendTools.join(", ") || "N/A",
            backendToolsOther: formData.backendToolsOther || "N/A",
            fullstackTools: formData.fullstackTools.join(", ") || "N/A",
            fullstackToolsOther: formData.fullstackToolsOther || "N/A",
            mobileTools: formData.mobileTools.join(", ") || "N/A",
            mobileToolsOther: formData.mobileToolsOther || "N/A",
            referralSourceOther: formData.referralSourceOther || "N/A",
        };

        try {           
            setLoading(true);
            const response = await fetch(googleScriptURL, {
                method: "POST",
                mode: "no-cors",
                body: JSON.stringify(formAppData),
                headers: {
                    "Content-Type": "application/json"
                }
            });

            const text = await response.text();
            setOpen(true)
            console.log("Response:", text);
         

            setFormData({
                email: '',
                firstName: '',
                lastName: '',
                phoneNumber: '',
                city: '',
                stack: '',
                frontendTools: [],
                frontendToolsOther: '',
                backendTools: [],
                backendToolsOther: '',
                fullstackTools: [],
                fullstackToolsOther: '',
                mobileTools: [],
                mobileToolsOther: '',
                referralSource: "",
                referralSourceOther: "",
            })
        } catch (validationError: any) {
            console.log("Error submitting form:", validationError);
            alert("Failed to submit form.");           
            return;
        } finally {
            setLoading(false);
        }
    };



    return (
        <div className='mt-[100px] flex justify-center items-center'>
            <form onSubmit={handleSubmit} className='lg:w-[900px] space-y-12'>
                <div>
                    <label className='flex items-center space-x-2 text-white text-[22px]'>
                        <span>Email</span>
                        <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                    </label>

                    <input
                        type="email"
                        name="email"
                        placeholder='johndoe@gmail.com'
                        className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className='grid lg:grid-cols-2 lg:gap-x-6 lg:space-y-0 space-y-6'>
                    <div>
                        <label className='flex items-center space-x-2 text-white text-[22px]'>
                            <span>First name</span>
                            <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                        </label>

                        <input
                            type="text"
                            name="firstName"
                            placeholder='John'
                            className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            value={formData.firstName}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div>
                        <label className='flex items-center space-x-2 text-white text-[22px]'>
                            <span>Last name</span>
                            <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                        </label>

                        <input
                            type="text"
                            name="lastName"
                            placeholder='Doe'
                            className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                </div>

                <div className='grid lg:grid-cols-2 gap-6'>
                    <div>
                        <label className='flex items-center space-x-2 text-white text-[22px]'>
                            <span>Phone number</span>
                            <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                        </label>

                        <input
                            type="text"
                            name="phoneNumber"
                            placeholder='+2340000000000'
                            className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div>
                        <label className='flex items-center space-x-2 text-white text-[22px]'>
                            <span>City</span>
                            <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                        </label>

                        <input
                            type="text"
                            name="city"
                            placeholder='Lagos'
                            className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            value={formData.city}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                </div>

                <fieldset>
                    <legend className='mb-4 flex items-center space-x-2 text-white text-[22px]'>
                        <span>What stack are you most proficient in or looking to land a job in with this fellowship?</span>
                        <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                    </legend>

                    <div className='space-y-6'>
                        <div>
                            <input
                                type="radio"
                                name="stack"
                                value='product-design'
                                checked={selectedStack === 'product-design'}
                                onChange={handleStackChange}                                
                            />
                            <label htmlFor='product-design' className='pl-2 text-[#C3C5CC]'>Product Design</label>
                        </div>

                        <div>
                            <input
                                type="radio"
                                name="stack"
                                value='product-management'
                                checked={selectedStack === 'product-management'}
                                onChange={handleStackChange}
                            />
                            <label htmlFor='product-management' className='pl-2 text-[#C3C5CC]'>Product Management</label>
                        </div>

                        <div>
                            <input
                                type="radio"
                                name="stack"
                                value='frontend'
                                checked={selectedStack === 'frontend'}
                                onChange={handleStackChange}
                            />
                            <label htmlFor='frontend' className='pl-2 text-[#C3C5CC]'>Frontend</label>
                        </div>

                        <div>
                            <input
                                type="radio"
                                name="stack"
                                value='backend'
                                checked={selectedStack === 'backend'}
                                onChange={handleStackChange}
                            />
                            <label htmlFor='backend' className='pl-2 text-[#C3C5CC]'>Backend</label>
                        </div>

                        <div>
                            <input
                                type="radio"
                                name="stack"
                                value='fullstack'
                                checked={selectedStack === 'fullstack'}
                                onChange={handleStackChange}
                            />
                            <label htmlFor='full-stack' className='pl-2 text-[#C3C5CC]'>Full Stack</label>
                        </div>

                        <div>
                            <input
                                type="radio"
                                name="stack"
                                value='mobile'
                                checked={selectedStack === 'mobile'}
                                onChange={handleStackChange}
                            />
                            <label htmlFor='mobile' className='pl-2 text-[#C3C5CC]'>Mobile</label>
                        </div>
                    </div>
                </fieldset>

                {
                    selectedStack === 'product-design' &&
                    <ProductDesignForm formData={formData} setFormData={setFormData} />
                }

                {
                    selectedStack === "product-management" &&
                    <ProductManagementForm formData={formData} setFormData={setFormData} />
                }

                {
                    selectedStack === "frontend" &&
                    <FrontendForm formData={formData} setFormData={setFormData} />
                }

                {
                    selectedStack === "backend" &&
                    <BackendForm formData={formData} setFormData={setFormData} />
                }

                {
                    selectedStack === "fullstack" &&
                    <FullStackForm formData={formData} setFormData={setFormData} />
                }

                {
                    selectedStack === "mobile" &&
                    <MobileForm formData={formData} setFormData={setFormData} />
                }

                <Button type='submit' text={loading ? "Submitting" : "Submit"} secondary={true} disabled={loading} isLoading={loading} />
                <Snackbar
                    open={open}
                    autoHideDuration={6000}
                    onClose={handleClose}
                    message="Form submitted successfully!"
                    // action={action}
                    anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                // anchorOrigin={{ vertical, horizontal }}
                />
            </form>
        </div>
    )
}

export default UptickApplicationForm