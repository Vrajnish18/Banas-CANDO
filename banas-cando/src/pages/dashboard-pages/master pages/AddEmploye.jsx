import React from 'react'

const AddEmploye = () => {
    return (
        <div>
            {/* Title */}
            <h1 className="text-[24px] md:text-[30px] border-b border-[#e4e4e499] pb-[5px] mb-4">
                Employee - [New Mode]
            </h1>

            {/* Form Section */}
            <div className="p-[20px] bg-white rounded-md shadow-sm">
                <p className="mb-[30px] text-[18px] font-medium">Employee Entry</p>

                {/* Responsive grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px] md:gap-[30px]">
                    {/* Input fields */}
                    <div className="w-full">
                        <p>
                            Employee Name:<span className="text-[red]"> *</span>
                        </p>
                        <input
                            type="text"
                            className="border border-[#d1d5db] w-full rounded-[5px] p-2 focus:outline-none focus:ring-2 focus:ring-green-200"
                        />
                    </div>

                    <div className="w-full">
                        <p>
                            Employee Number:<span className="text-[red]"> *</span>
                        </p>
                        <input
                            type="text"
                            className="border border-[#d1d5db] w-full rounded-[5px] p-2 focus:outline-none focus:ring-2 focus:ring-green-200"
                        />
                    </div>

                    <div className="w-full">
                        <p>
                            Designation:<span className="text-[red]"> *</span>
                        </p>
                        <input
                            type="text"
                            className="border border-[#d1d5db] w-full rounded-[5px] p-2 focus:outline-none focus:ring-2 focus:ring-green-200"
                        />
                    </div>

                    <div className="w-full">
                        <p>
                            Department:<span className="text-[red]"> *</span>
                        </p>
                        <select className="bg-white rounded-[5px] border border-[#d1d5db] w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-200">
                            <option>Select</option>
                            <option>HR</option>
                            <option>Finance</option>
                            <option>IT</option>
                        </select>
                    </div>

                    <div className="w-full">
                        <p>
                            Qualification:<span className="text-[red]"> *</span>
                        </p>
                        <input
                            type="text"
                            className="border border-[#d1d5db] w-full rounded-[5px] p-2 focus:outline-none focus:ring-2 focus:ring-green-200"
                        />
                    </div>

                    <div className="w-full">
                        <p>Joining Date:</p>
                        <input
                            type="date"
                            className="border border-[#d1d5db] w-full rounded-[5px] p-2 focus:outline-none focus:ring-2 focus:ring-green-200"
                        />
                    </div>

                    <div className="w-full">
                        <p>File Upload:</p>
                        <input
                            type="file"
                            className="border border-[#d1d5db] text-[14px] w-full rounded-[5px] p-1 bg-white"
                        />
                    </div>

                    <div className="w-full">
                        <p>
                            Password:<span className="text-[red]"> *</span>
                        </p>
                        <input
                            type="password"
                            className="border border-[#d1d5db] w-full rounded-[5px] p-2 focus:outline-none focus:ring-2 focus:ring-green-200"
                        />
                    </div>
                </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row p-[15px] bg-[#dbdbdb4d] gap-[15px] justify-center mt-[20px] rounded-md">
                <button className="py-[6px] px-[20px] text-white bg-[#34d134c2] rounded-[5px] hover:bg-[#2cc22c] transition-all">
                    OK
                </button>

                <button className="py-[6px] px-[20px] text-black bg-white border border-[#d1d5db] rounded-[5px] hover:bg-[#f5f5f5] transition-all">
                    Cancel
                </button>
            </div>
        </div>
    )
}

export default AddEmploye
