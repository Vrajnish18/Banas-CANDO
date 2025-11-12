import React from 'react'

const ImportEmployee = () => {
    return (
        <div>
            {/* Page Title */}
            <h1 className="text-[24px] md:text-[30px] border-b border-[#e4e4e499] pb-[5px] mb-[15px]">
                Import Employee
            </h1>

            {/* Download link */}
            <p className="text-[blue] text-[14px] mb-[30px] mt-[15px] cursor-pointer hover:underline">
                Download MS Excel Template
            </p>

            {/* Upload Section */}
            <div className="flex flex-col md:flex-row gap-[20px] md:gap-[40px] mb-[30px]">
                {/* Excel File */}
                <div className="w-full md:w-[40%]">
                    <p className="font-medium">
                        MS Excel File:<span className="text-[red]"> *</span>
                    </p>
                    <input
                        type="file"
                        className="border border-[#d1d5db] text-[14px] w-full rounded-[5px] p-1 bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
                    />
                </div>

                {/* Sheet Selector */}
                <div className="w-full md:w-[40%] md:ml-[80px]">
                    <p className="font-medium">
                        Sheet:<span className="text-[red]"> *</span>
                    </p>
                    <select className="bg-white border border-[#d1d5db] w-full rounded-[5px] p-1 focus:outline-none focus:ring-2 focus:ring-green-200">
                        <option value="">Select Sheet</option>
                        <option>Sheet1</option>
                        <option>Sheet2</option>
                    </select>
                </div>
            </div>

            {/* Import Button */}
            <button className="py-[6px] px-[15px] bg-[#34d134c2] text-white rounded-[5px] hover:bg-[#2cc22c] transition-all">
                Import
            </button>
        </div>
    )
}

export default ImportEmployee
