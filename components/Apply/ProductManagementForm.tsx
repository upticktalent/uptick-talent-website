/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import Image from 'next/image';
import React from 'react'


const ProductManagementForm = ({ formData, setFormData }: { formData: any, setFormData: any }) => {


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    return (
        <div className='space-y-12'>
            {/* <fieldset>
                <legend className='mb-4 flex items-center space-x-2 text-white text-[22px]'>
                    <span>How many years of design experience do you currently have? </span>
                    <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                </legend>

                <div className='space-y-6'>
                    {['less-than-a-year', '1-2years', 'above-2-years'].map((value) => (
                        <div key={value}>
                            <input
                                type="radio"
                                name="designExperience"
                                value={value}
                                checked={formData.designExperience === value}
                                onChange={handleChange}
                            />
                            <label className='pl-2 text-[#C3C5CC] capitalize'>
                                {value.replace('-', ' ')}
                            </label>
                        </div>
                    ))}
                </div>
            </fieldset> */}

            <div>
                <label className='flex items-center space-x-2 text-white text-[22px]'>
                    <span>Link to portfolio or one of your completed project</span>
                    <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                </label>

                <input
                    type="text"
                    name="portfolioLink"
                    placeholder='type here ...'
                    className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                    value={formData.portfolioLink}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label className='flex items-center space-x-2 text-white text-[22px]'>
                    <span>What are your career goals within the next two years?</span>
                    <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                </label>

                <input
                    type="text"
                    name="careerGoals"
                    placeholder='type here ...'
                    value={formData.careerGoals}
                    onChange={handleChange}
                    className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                />
            </div>

            <fieldset>
                <legend className='mb-4 flex items-center space-x-2 text-white text-[22px]'>
                    <span>Are you able to commit at least 40 hours per week to participate fully in the fellowship?</span>
                    <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                </legend>

                <div className='space-y-6'>
                    {['yes', 'no', 'other'].map((value) => (
                        <div key={value}>
                            <input
                                type="radio"
                                name="commitment"
                                value={value}
                                checked={formData.commitment === value}
                                onChange={handleChange}
                            />
                            <label className='pl-2 text-[#C3C5CC] capitalize'>{value}</label>
                        </div>
                    ))}
                    {
                        formData.commitment === 'other' && <input
                            type="text"
                            name="commitmentOther"
                            placeholder='Specify other...'
                            className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            value={formData.commitmentOther || ''}
                            onChange={handleChange}
                        />
                    }
                </div>
            </fieldset>

            <fieldset>
                <legend className='mb-4 flex items-center space-x-2 text-white text-[22px]'>
                    <span>How do you get to know about the Fellowship?</span>
                    <Image src="/assets/asterisk.png" width={24} height={24} alt="asterisk logo" />
                </legend>

                <div className='space-y-6'>
                    {['tech-communities', 'developer-group', 'social-media', 'email', 'friends'].map((value) => (
                        <div key={value}>
                            <input
                                type="radio"
                                name="referralSource"
                                value={value}
                                checked={formData.referralSource === value}
                                onChange={handleChange}
                            />
                            <label className='pl-2 text-[#C3C5CC] capitalize'>
                                {value.replace('-', ' ')}
                            </label>
                        </div>
                    ))}
                    <div>
                        <input
                            type="radio"
                            name="referralSource"
                            value="other"
                            checked={formData.referralSource === 'other'}
                            onChange={(e) => {
                                handleChange(e);

                            }}
                        />
                        <label className='pl-2 text-[#C3C5CC]'>Other</label>
                    </div>
                    {formData.referralSource === 'other' && (
                        <input
                            type="text"
                            name="referralSourceOther"
                            placeholder='Specify other...'
                            className='mt-4 w-full rounded-[16px] p-6 text-[20px] placeholder:text-[#76777E] bg-[#1F2229] text-white'
                            value={formData.referralSourceOther || ''}
                            onChange={handleChange}
                        />
                    )}
                </div>
            </fieldset>
        </div>
    )
}

export default ProductManagementForm