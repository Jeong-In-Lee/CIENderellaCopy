import { useState } from 'react';

function FileUpload({ onOkayButtonClicked, onCancelButtonClicked }) {
	const [file, setFile] = useState(null);

	const handleFileChange = (event) => {
		const selectedFile = event.target.files[0];
		if (selectedFile) {
			setFile(selectedFile);
		}
	};

	return (
		<div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center w-full h-screen bg-black bg-opacity-50">
			<div className="relative p-8 bg-white dark:bg-gray-700">
				<div className="flex flex-col gap-4">
					<label
						htmlFor="dropzone-file"
						className="flex flex-col items-center min-w-[790px] min-h-[300px] justify-center w-full h-full border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
					>
						<div className="flex flex-col items-center justify-center">
							<svg
								className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
								aria-hidden="true"
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 20 16"
							>
								<path
									stroke="currentColor"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
								/>
							</svg>
							<p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
								<span className="font-semibold">
									Click to upload
								</span>{' '}
								or drag and drop
							</p>
							<p className="text-xs text-gray-500 dark:text-gray-400">
								mp4, avi, mkv, mov, xlsx
							</p>
							{file && (
								<p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
									Selected file: {file.name}
								</p>
							)}
						</div>
						<input
							id="dropzone-file"
							type="file"
							className="hidden"
							onChange={handleFileChange}
						/>
					</label>

					<div className="flex justify-end items-end gap-4">
						<button
							onClick={() => {
								setFile(null);
								onCancelButtonClicked();
							}}
							className="min-w-[130px] min-h-[42px] text-white bg-cienRed hover:bg-[#D93648] text-action-small font-action-small font-Medium px-[57px] py-[13px] text-center"
						>
							취소
						</button>
						<button
							onClick={(e) => {
								onOkayButtonClicked(file);
							}}
							className="min-w-[130px] min-h-[42px] text-white bg-cienNeonBlue-700 hover:bg-cienNeonBlue-500 text-action-small font-action-small font-Medium px-[57px] py-[13px] text-center"
						>
							확인
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default FileUpload;
