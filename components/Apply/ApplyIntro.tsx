import Image from 'next/image'
import Link from 'next/link'
import React from 'react';
import { LOGO } from '@/public';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

const ApplyIntro = () => {
  return (
    <div>
      <div className="flex items-center justify-center">
        <Link href="/">
          <Image src={LOGO} alt="logo" />
        </Link>
      </div>
      <h1 className='mt-6 font-medium text-center text-[40px] '>Uptick Talent Fellowship</h1>
      <ul className='space-y-4 text-[#C3C5CC] text-[22px] mt-12'>
        <li>
          <span className="font-bold text-white">Uptick Talent Fellowship</span> is a <span className="font-bold text-white">free, tailored, and personalized</span> program designed to support <span className="font-bold text-white">self-taught software engineers, product designers, and product managers</span>  in developing the skills, experience, and confidence needed to secure entry-level roles in the tech industry.
        </li>

        <li>
          This <span className="font-bold text-white">5-month fellowship</span> provides structured mentorship, job-readiness support, and real-world project experience to help you land your <span className="font-bold text-white">first opportunity in a technology company—at no cost to you.</span>
        </li>

        <li>
          The program is carefully structured to <span className="font-bold text-white">evaluate your current skill level, identify knowledge gaps</span>, and help you grow into an <span className="font-bold text-white">employable, world-class professional</span>—whether {"you're"} building in code, designing user experiences, or managing product development.
        </li>
      </ul>

      <div className='text-[22px] mt-12'>
        <p className='font-bold flex items-center space-x-2'>
          <RocketLaunchIcon />
          <span className="block">Who should apply?</span>
        </p>
        <p className='text-[20px] py-1 '>Are you a self-taught:</p>
        <ul className='mt-2 pl-4 space-y-4 text-[#C3C5CC]'>
          <li className='flex items-center space-x-2'>
            <CheckBoxIcon className="text-green-400" />
            <span>
              Software engineer
            </span>
          </li>

          <li className='flex items-center space-x-2'>
            <CheckBoxIcon className="text-green-400" />
            <span>
              Product designer
            </span>
          </li>

          <li className='flex items-center space-x-2'>
            <CheckBoxIcon className="text-green-400" />
            <span>
              Product manager
            </span>
          </li>
        </ul>

        <p className='text-[20px] py-4 font-bold'>…with little to no professional experience and struggling to break into tech?</p>
      </div>

      <div className='text-[22px] mt-12'>
        <p className='font-bold'>Application Deadline: May 25</p>
        <p className='text-[#C3C5CC]'>
          <span className="font-bold text-white">Apply now</span> using the form below, and our team will reach out to support your journey!
        </p>
      </div>
    </div>
  )
}

export default ApplyIntro