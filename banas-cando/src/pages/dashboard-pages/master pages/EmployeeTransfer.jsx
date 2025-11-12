import React from 'react'

const EmployeeTransfer = () => {
    return (
        <div>
            {/* Page Title */}
            <h1 className="text-[24px] md:text-[30px] border-b border-[#e4e4e499] pb-[5px] mb-[20px]">
                Employee Transfer
            </h1>

            {/* Main Content Box */}
            <div className="p-[20px] bg-white rounded-md shadow-sm">
                <p className="mb-[30px] text-[16px] font-medium">Employee Transfer</p>

                {/* Form Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[20px] md:gap-[40px] mb-[30px]">
                    {/* Employee Name */}
                    <div className="w-full">
                        <p>
                            Employee Name:<span className="text-[red]"> *</span>
                        </p>
                        <input
                            type="text"
                            className="border border-[#d1d5db] w-full rounded-[5px] p-2 focus:outline-none focus:ring-2 focus:ring-green-200"
                        />
                    </div>

                    {/* Select 1 */}
                    <div className="w-full">
                        <p>
                            From Department:<span className="text-[red]"> *</span>
                        </p>
                        <select className="bg-white border border-[#d1d5db] rounded-[5px] w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-200">
                            <option value="">Select</option>
                            <option>HR</option>
                            <option>Finance</option>
                            <option>IT</option>
                        </select>
                    </div>

                    {/* Select 2 */}
                    <div className="w-full">
                        <p>
                            To Department:<span className="text-[red]"> *</span>
                        </p>
                        <select className="bg-white border border-[#d1d5db] rounded-[5px] w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-200">
                            <option value="">Select</option>
                            <option>HR</option>
                            <option>Finance</option>
                            <option>IT</option>
                        </select>
                    </div>
                </div>

                {/* Import Button */}
                <button className="py-[6px] flex justify-self-end px-[15px] flex cursor-pointer text-white bg-[#34d134c2] hover:bg-[#2cc22c] rounded-[5px] transition-all">
                    Import
                </button>
            </div>
        </div>
    )
}

export default EmployeeTransfer
