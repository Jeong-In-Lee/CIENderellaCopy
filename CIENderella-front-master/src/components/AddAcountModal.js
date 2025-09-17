import { useState } from 'react';
import CustomTextArea from './CustomTextArea';
import CustomInput from './CustomInput';
import CustomDropdown from './CustomDropdown';

function AddAcountModal({ buttonClicked, setModalOpened }) {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [department, setDepartment] = useState('');

	const menuOptions = [
		{ label: '마스터' },
		{ label: '회장' },
		{ label: '회장단' },
		{ label: '일반' },
	];

	// 입력값이 모두 채워졌는지 확인하는 변수
	const isFormValid = name && email && department;

	// 외부 클릭 시 모달 닫기
	const handleOutsideClick = (e) => {
		// 모달 내부를 클릭한 경우에는 닫히지 않도록
		if (e.target.id === 'modal-background') {
			setModalOpened(false);
		}
	};

	return (
		<div
			id="modal-background"
			className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center w-full h-screen bg-black bg-opacity-50"
			onClick={handleOutsideClick} // 외부 클릭 시 모달 닫기
		>
			<div className="relative flex flex-col min-w-[562px] min-h-[226px] bg-cienWhite">
				{/* 모달 본문 */}
				<div className="flex flex-col px-[23px] py-[29px] gap-3">
					<div className="flex flex-row items-center gap-3">
						<p className="min-w-[60px] text-body-medium font-body-medium font-medium text-cienBlack">
							이름
						</p>
						<CustomInput
							id="name"
							size="mid"
							placeHolder={''}
							value={name}
							isValid={true}
							onValidate={(value) => {}}
							setValue={setName}
							onBlur={() => {
								setName(name);
							}}
						/>
					</div>
					<div className="flex flex-row items-center gap-3">
						<p className="min-w-[60px] text-body-medium font-body-medium font-medium text-cienBlack">
							학과
						</p>
						<CustomInput
							id="department"
							size="mid"
							placeHolder={''}
							value={department}
							isValid={true}
							onValidate={(value) => {}}
							setValue={setDepartment}
							onBlur={() => {
								setDepartment(department);
							}}
						/>
					</div>
					<div className="flex flex-row items-center gap-3">
						<p className="min-w-[60px] text-body-medium font-body-medium font-medium text-cienBlack">
							이메일
						</p>
						<CustomInput
							id="email"
							size="mid"
							placeHolder={''}
							value={email}
							isValid={true}
							onValidate={(value) => {}}
							setValue={setEmail}
							onBlur={() => {
								setEmail(email);
							}}
						/>
					</div>
					<div className="flex flex-row items-center gap-3">
						<p className="min-w-[60px] text-body-medium font-body-medium font-medium text-cienBlack">
							권한
						</p>
						<CustomDropdown options={menuOptions} />
					</div>
				</div>
				{/* 모달 푸터 */}
				<div className="flex justify-end pb-[7px] pr-[13px]">
					<button
						onClick={buttonClicked}
						className={`min-w-[130px] min-h-[46px] text-white ${
							isFormValid
								? 'bg-cienNeonBlue-700 hover:bg-cienNeonBlue-500'
								: 'bg-gray-400 cursor-not-allowed'
						} text-action-small font-action-small font-Medium focus:ring-4 focus:outline-none focus:ring-blue-300 px-[57px] py-[13px] text-center`}
						disabled={!isFormValid} // 입력 값이 모두 채워지지 않으면 버튼 비활성화
					>
						추가
					</button>
				</div>
			</div>
		</div>
	);
}

export default AddAcountModal;
