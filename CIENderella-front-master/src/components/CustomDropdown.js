import { useState } from 'react';

function CustomDropdown({ options }) {
	const [isOpen, setIsOpen] = useState(false);

	const toggleDropdown = () => setIsOpen(!isOpen);

	const [selectedOption, setSelectedOption] = useState('일반');

	return (
		<div className="relative inline-block text-left">
			<div>
				<button
					type="button"
					className="inline-flex min-w-[150px] min-h-[32px] justify-between gap-x-1.5 rounded-md bg-cienWhite px-3 py-2 text-body-medium text-cienBlack shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
					id="menu-button"
					aria-expanded={isOpen}
					aria-haspopup="true"
					onClick={toggleDropdown}
				>
					{selectedOption}
					<svg
						className="-mr-1 size-5 text-gray-400"
						viewBox="0 0 20 20"
						fill="currentColor"
						aria-hidden="true"
					>
						<path
							fillRule="evenodd"
							d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
							clipRule="evenodd"
						/>
					</svg>
				</button>
			</div>

			{isOpen && (
				<div
					className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden"
					role="menu"
					aria-orientation="vertical"
					aria-labelledby="menu-button"
					tabIndex="-1"
				>
					<div className="py-1" role="none">
						{options.map((option, index) => (
							<button
								key={index}
								className="block w-full text-left px-4 py-2 text-sm text-gray-700"
								role="menuitem"
								onClick={() => {
									setSelectedOption(option.label); // 선택된 옵션을 업데이트
									setIsOpen(false); // 드롭다운 닫기
								}}
							>
								{option.label}
							</button>
						))}
					</div>
				</div>
			)}
		</div>
	);
}

export default CustomDropdown;
