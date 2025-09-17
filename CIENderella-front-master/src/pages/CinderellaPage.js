import React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BasicLayout from '../layout/BasicLayout';
import ToggleSwitch from '../components/ToggleSwitch';
import CustomInput from '../components/CustomInput';
import CheckBox from '../components/CheckBox';
import AddInput from '../components/AddInput';
import ButtonComponent from '../components/ButtonComponent';
import colors from '../layout/color';
import {
	getWriterList,
	postWriter,
	patchWriter,
	getReasonList,
	postReason,
	patchReason,
	deleteWriter,
	deleteReason,
	getContent,
	patchContent,
} from '../api/api';
import SmallModal from '../components/SmallModal';
import Fetching from '../components/Fetching';
import { contentInitial } from '../api/data';
import { makeReplacement } from '../layout/replace';

function CinderellaPage(props) {
	const navigate = useNavigate();

	const [autoAction, setAutoAction] = useState(false);

	const [startTime, setStartTime] = useState('');
	const [isStartTimeValid, setIsStartTimeValid] = useState(true);
	const [endTime, setEndTime] = useState('');
	const [isEndTimeValid, setIsEndTimeValid] = useState(true);

	const validateTime = (value, id) => {
		const isValid = /^(0|1[0-9]|2[0-3])$|^[0-9]$/.test(value);

		if (id == 'startTime') {
			setIsStartTimeValid(isValid);
		} else {
			setIsEndTimeValid(isValid);
		}
	};

	const [password, setPassword] = useState('');
	const [isPasswordValid, setIsPasswordValid] = useState(true);
	const validatePassword = (value, id) => {
		const isValid =
			/^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{4,10}$/.test(
				value,
			);
		setIsPasswordValid(isValid);
	};

	const [editWriterMode, setEditWriterMode] = useState(false);
	const [editReasonMode, setEditReasonMode] = useState(false);

	const [writerValue, setWriterValue] = useState('');
	const [reasonValue, setReasonValue] = useState('');

	const [modalOpen, setModalOpen] = useState(false);

	const [fetching, setFetching] = useState(false);
	const [writerList, setWriterList] = useState([]);
	const [reasonList, setReasonList] = useState([]);
	const [refresh, setRefresh] = useState(false);

	const [contents, setContents] = useState(contentInitial);

	//----------------api 관련 함수들------------------

	//content(startTime, endTime, password)
	useEffect(() => {
		setFetching(true);
		getContent().then((data) => {
			setContents(data.data);
			setStartTime(data.data.startTime);
			setEndTime(data.data.endTime);
			setPassword(data.data.password);
			setAutoAction(data.data.status);
		});
		setFetching(false);
	}, [refresh]);

	const onContentsChanged = async (e, status) => {
		try {
			setFetching(true);
			await patchContent({
				startTime: startTime,
				endTime: endTime,
				password: password,
				status: status,
				title: contents.title,
				text: contents.text,
			});
			setRefresh(!refresh);
		} catch (error) {
			console.error('contents 수정 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
	};

	// writer 관련
	useEffect(() => {
		setFetching(true);
		getWriterList().then((data) => {
			setWriterList(data);
		});
		setFetching(false);
	}, [refresh]);

	const handleClickAddWriter = async (e) => {
		try {
			setFetching(true);
			await postWriter({ text: writerValue });
			setWriterValue('');
			setRefresh(!refresh);
		} catch (error) {
			console.error('작성자 추가 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
	};

	const handleWriterCheckChanged = async (e, writer) => {
		try {
			setFetching(true);
			await patchWriter({
				id: writer.id,
				text: writer.text,
				valid: e.target.checked,
			});
			setRefresh(!refresh);
		} catch (error) {
			console.error('체크 수정 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
	};

	const handleDeleteWriter = async (e, id) => {
		if (writerList.length > 1) {
			try {
				setFetching(true);
				await deleteWriter(id);
				setRefresh(!refresh);
			} catch (error) {
				console.error('삭제 중 오류 발생:', error);
			} finally {
				setFetching(false);
			}
		}
	};

	// reason 관련
	useEffect(() => {
		setFetching(true);
		getReasonList().then((data) => {
			setReasonList(data);
		});
		setFetching(false);
	}, [refresh]);

	const handleClickAddReason = async (e) => {
		try {
			setFetching(true);
			await postReason({ text: reasonValue });
			setReasonValue('');
			setRefresh(!refresh);
		} catch (error) {
			console.error('사유 추가 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
	};

	const handleResonCheckChanged = async (e, reason) => {
		try {
			setFetching(true);
			await patchReason({
				id: reason.id,
				text: reason.text,
				valid: e.target.checked,
			});
			setRefresh(!refresh);
		} catch (error) {
			console.error('사유 체크 수정 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
	};

	const handleDeleteReason = async (e, id) => {
		if (reasonList.length > 1) {
			try {
				setFetching(true);
				await deleteReason(id);
				setRefresh(!refresh);
			} catch (error) {
				console.error('사유 삭제 중 오류 발생:', error);
			} finally {
				setFetching(false);
			}
		}
	};

	//시간

	return (
		<div className="flex max-w-[1052px] min-h-screen pb-4">
			{fetching && <Fetching />}

			<div className="grid grid-cols-[1fr_4fr] bg-backGroundColor justify-center">
				{/* 사이드바 */}
				<div className="flex">
					<BasicLayout navigate={navigate} />
				</div>

				{/* 오른쪽 컨텐츠 */}
				<main className="grid grid-rows-[auto_1fr_auto] pt-[152px] min-h-screen">
					{/* 하얀 컨테이너 영역 */}
					<section className="bg-cienWhite rounded-2xl min-w-[1052px] shadow-md px-[20px] py-[32px] flex flex-col h-full">
						<div className="flex justify-between items-center">
							<h2 className="text-title-medium font-title-medium font-bold text-cienGray-100">
								야간 사용 신청
							</h2>
							<div className="flex justify-between items-center">
								<h2 className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
									자동실행
								</h2>
								<ToggleSwitch
									checked={autoAction}
									onChange={(e) => {
										const newValue = e.target.checked;
										setAutoAction(newValue);
										onContentsChanged(e, newValue);
									}}
								/>
							</div>
						</div>

						{/* 회색줄 */}
						<div className="w-full h-[1px] bg-gray-300 my-[24px]" />

						{/* 실행시간 및 패스워드 칸 */}
						<div className="flex flex-col">
							{/* 실행시간  */}
							<div className="flex flex-col">
								<p className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
									실행시간
								</p>
								<p className="text-body-medium font-body-medium font-medium text-cienGray-300 py-[12px]">
									설정된 두 시간 사이의 무작위 시간에 야간
									사용 신청글이 작성됩니다.
									<br /> 시간은 0 ~ 23 의 숫자로만 입력
									가능합니다.
								</p>
								<div className="flex flex-col w-auto h-auto items-start gap-1 relative">
									<div className="items-center flex flex-row pl-[20px] gap-[12px]">
										<p className="text-body-medium font-body-medium font-medium text-cienGray-100">
											시작시간
										</p>
										<CustomInput
											id="startTime"
											// type="number"
											value={startTime}
											setValue={setStartTime}
											isValid={isStartTimeValid}
											onValidate={validateTime}
											onBlur={(e) => {
												onContentsChanged(
													e,
													autoAction,
												);
											}}
										/>
									</div>

									<div className="items-center flex flex-row pl-[20px] gap-[12px]">
										<p className="text-body-medium font-body-medium font-medium text-cienGray-100">
											종료시간
										</p>
										<CustomInput
											id="endTime"
											// type="number"
											value={endTime}
											setValue={setEndTime}
											isValid={isEndTimeValid}
											onValidate={validateTime}
											onBlur={(e) => {
												onContentsChanged(
													e,
													autoAction,
												);
											}}
										/>
									</div>
								</div>
							</div>

							{/* 패스워드  */}
							<div className="flex flex-col mt-6">
								<p className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
									패스워드
								</p>
								<p className="text-body-medium font-body-medium font-medium text-cienGray-300 py-[12px]">
									업로드된 야간 사용 신청서의 수정을 위해
									사용되는 패스워드입니다.
									<br />
									패스워드는 영문 알파벳, 숫자, 특수문자를
									포함해 4~10자로 작성해야 합니다.
								</p>
								<div className="items-center flex flex-row pl-[20px] gap-[12px]">
									<p className="text-body-medium font-body-medium font-medium text-cienGray-100">
										패스워드
									</p>
									<CustomInput
										id="password"
										// type="number"
										value={password}
										setValue={setPassword}
										isValid={isPasswordValid}
										onValidate={validatePassword}
										onBlur={(e) => {}}
									/>
								</div>
							</div>
						</div>

						{/* 회색줄 */}
						<div className="w-full h-[1px] bg-gray-300 my-[24px]" />

						{/* 작성자 및 사유 */}
						<div className="flex flex-row justify-between h-auto w-full gap-15">
							{/* 작성자 */}
							<div className="flex flex-col min-w-[476px]">
								<div className="flex flex-col">
									<div className="flex flex-row justify-between">
										<p className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
											작성자
										</p>
										<p
											className="text-body-medium font-body-medium font-medium text-cienGray-500"
											onClick={() =>
												setEditWriterMode(
													!editWriterMode,
												)
											}
											style={{ cursor: 'default' }}
										>
											작성자 편집
										</p>
									</div>
									<p className="text-body-medium font-body-medium font-medium text-cienGray-300 py-[12px]">
										선택된 항목 중 무작위로 한 명의 이름이
										작성자로 작성됩니다.
										<br /> (1개일 때는 삭제 불가능)
									</p>
								</div>
								<div className="flex flex-col">
									{editWriterMode && (
										<div className="pb-3">
											<AddInput
												id="writer"
												onClicked={handleClickAddWriter}
												value={writerValue}
												setValue={setWriterValue}
												placeHolder="이름을 입력해주세요"
											></AddInput>
										</div>
									)}

									{writerList.map((writer) => (
										<CheckBox
											key={writer.id}
											id={writer.id}
											label={writer.text}
											checked={writer.valid}
											onCheckChanged={(e) =>
												handleWriterCheckChanged(
													e,
													writer,
												)
											}
											editable={editWriterMode}
											deleteClicked={(e) =>
												handleDeleteWriter(e, writer.id)
											}
										></CheckBox>
									))}
								</div>
							</div>

							{/* 신청 사유 */}
							<div className="flex flex-col">
								<div className="flex flex-col min-w-[476px]">
									<div className="flex flex-row justify-between">
										<p className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
											신청 사유
										</p>
										<p
											className="text-body-medium font-body-medium font-medium text-cienGray-500"
											onClick={() =>
												setEditReasonMode(
													!editReasonMode,
												)
											}
											style={{ cursor: 'default' }}
										>
											사유 편집
										</p>
									</div>
									<p className="text-body-medium font-body-medium font-medium text-cienGray-300 py-[12px]">
										선택된 항목 중 무작위로 하나의 항목이
										신청 사유로 작성됩니다.
										<br /> (1개일 때는 삭제 불가능)
									</p>
								</div>
								<div className="flex flex-col">
									{editReasonMode && (
										<div className="pb-3">
											<AddInput
												id="reason"
												onClicked={handleClickAddReason}
												value={reasonValue}
												setValue={setReasonValue}
												placeHolder="사유를 입력해주세요"
											></AddInput>
										</div>
									)}

									{reasonList.map((reason) => (
										<CheckBox
											key={reason.id}
											id={reason.id}
											label={reason.text}
											checked={reason.valid}
											onCheckChanged={(e) =>
												handleResonCheckChanged(
													e,
													reason,
												)
											}
											editable={editReasonMode}
											deleteClicked={(e) =>
												handleDeleteReason(e, reason.id)
											}
										></CheckBox>
									))}
								</div>
							</div>
						</div>
					</section>

					{/* 하단 버튼 영역 */}
					<footer className="flex flex-row justify-between pt-[16px]">
						<div>
							<p className="text-body-medium font-body-medium font-medium text-cienGray-500">
								최종 저장 : 2025.02.10. 15:48 / 홍길동
							</p>
						</div>
						<div className="flex flex-row gap-4">
							<ButtonComponent
								label="템플릿 수정하기"
								onClicked={() => navigate('/template')}
								bgColor={colors.cienWhite}
								textColor={colors.cienGray100}
								width={'142px'}
								height={'40px'}
								design="border-[1px] border-cienGray-100 text-action-small font-action-small font-Medium"
							/>
							<ButtonComponent
								label="신청서 미리보기"
								onClicked={() => setModalOpen(true)}
								bgColor={colors.cienWhite}
								textColor={colors.cienGray100}
								width={'142px'}
								height={'40px'}
								design="border-[1px] border-cienGray-100 text-action-small font-action-small font-Medium"
							/>
						</div>
					</footer>
				</main>
			</div>

			{modalOpen && (
				<SmallModal
					buttonClicked={() => setModalOpen(false)}
					label={'신청서 미리보기'}
					title={makeReplacement(contents.title)}
					body={makeReplacement(contents.text)}
				/>
			)}
		</div>
	);
}

export default CinderellaPage;
