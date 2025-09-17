import { useState } from 'react';

function AddInput({
	id,
	onClicked = () => {},
	value,
	setValue,
	placeHolder = '',
}) {
	const handleChange = (e) => {
		setValue(e.target.value);
	};

	return (
		<div>
			<label htmlFor="voice-search" className="sr-only">
				Search
			</label>
			<div className="relative w-full">
				{/* <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
					<svg
						className="w-4 h-4 text-gray-500 dark:text-gray-400"
						aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 21 21"
					>
						<path
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							d="M11.15 5.6h.01m3.337 1.913h.01m-6.979 0h.01M5.541 11h.01M15 15h2.706a1.957 1.957 0 0 0 1.883-1.325A9 9 0 1 0 2.043 11.89 9.1 9.1 0 0 0 7.2 19.1a8.62 8.62 0 0 0 3.769.9A2.013 2.013 0 0 0 13 18v-.857A2.034 2.034 0 0 1 15 15Z"
						/>
					</svg>
				</div> */}
				<input
					type="text"
					id={id}
					className="min-w-[452px] min-h-[32px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder={placeHolder}
					value={value}
					onChange={handleChange}
					required
				/>
				<button
					type="button"
					onClick={onClicked}
					className="absolute inset-y-0 end-0 flex items-center pe-3"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						strokeWidth={1.5}
						stroke="currentColor"
						className="size-4"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M12 4.5v15m7.5-7.5h-15"
						/>
					</svg>
				</button>
			</div>
		</div>
	);
}

export default AddInput;
