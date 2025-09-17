import React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BasicLayout from '../layout/BasicLayout';
import ButtonComponent from '../components/ButtonComponent';
import colors from '../layout/color';
import SmallModal from '../components/SmallModal';
import { getContent, patchContent } from '../api/api';
import Fetching from '../components/Fetching';
import CustomTextArea from '../components/CustomTextArea';
import { contentInitial } from '../api/data';
import { makeReplacement } from '../layout/replace';

function TemplatePage(props) {
	const navigate = useNavigate();

	const [title, setTitle] = useState('');
	const [body, setBody] = useState('');
	const [contents, setContents] = useState(contentInitial);

	const [textChanged, setTextChanged] = useState(false);
	useEffect(() => {
		setTextChanged(contents.title !== title || contents.text !== body);
	}, [title, body]);

	const [modalOpen, setModalOpen] = useState(false);
	const [refresh, setRefresh] = useState(false);
	const [fetching, setFetching] = useState(false);

	//api 관련 함수들
	useEffect(() => {
		setFetching(true);
		getContent().then((data) => {
			setContents(data.data);
			setTitle(data.data.title);
			setBody(data.data.text);
		});
		setFetching(false);
	}, [refresh]);

	const onSaveClicked = async (e) => {
		setFetching(true);
		await patchContent({
			startTime: contents.startTime,
			endTime: contents.endTime,
			password: contents.password,
			status: contents.status,
			title: title,
			text: body,
		}).then(() => {
			setRefresh(!refresh);
			setFetching(false);
			setTextChanged(false);
		});
		setFetching(false);
		navigate('/cinderella');
	};

	return (
		<div className="flex max-w-[1012px] min-h-screen">
			{fetching && <Fetching />}
			<div className="grid grid-cols-[1fr_4fr] bg-backGroundColor justify-center">
				{/* 사이드바 */}
				<div className="flex">
					<BasicLayout navigate={navigate} />
				</div>

				{/* 오른쪽 컨텐츠 */}
				<main className="grid grid-rows-[auto_1fr_auto] pt-[152px] min-h-screen">
					{/* 하얀 컨테이너 영역 */}
					<section className="bg-cienWhite rounded-2xl shadow-md px-[20px] py-[32px] flex flex-col h-full">
						<div>
							<h2 className="text-title-medium font-title-medium font-bold text-cienGray-100">
								템플릿 수정하기
							</h2>
						</div>

						{/* 회색줄 */}
						<div className="flex w-full h-[1px] bg-gray-300 my-[24px]" />

						<div>
							<p className="text-body-medium font-body-medium font-medium text-cienGray-300 pb-[24px]">
								아래 템플릿에 입력한 형식에 따라 신청서가
								자동으로 작성됩니다.
								<br /> 오른쪽에 작성된 변수 목록과 작성 가이드를
								참고해 템플릿을 작성해주세요.
							</p>
						</div>

						{/* 제목 & 본문 & 변수목록 */}
						<div className="flex flex-row gap-6 justify-around">
							<div className="flex flex-col min-w-[494px]">
								<div className="flex flex-col gap-3">
									<p className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
										제목
									</p>
									<CustomTextArea
										id="title"
										size="full"
										value={title}
										setValue={setTitle}
									/>
								</div>
								<div className="flex flex-col gap-3 pt-[24px]">
									<p className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
										본문
									</p>
									<CustomTextArea
										id="body"
										size="full"
										value={body}
										setValue={setBody}
									/>
								</div>
							</div>
							<div className="flex flex-col min-w-[494px]">
								<div className="flex flex-col gap-3">
									<p className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
										변수 목록
									</p>
									<p className="text-body-medium font-body-medium font-medium text-cienGray-300">
										month
										<br /> day
										<br /> next_month
										<br /> next_day
										<br /> writer
										<br /> people
										<br /> reason
									</p>
									<p className="text-body-medium font-body-medium font-medium text-cienGray-300">
										{'{변수}'}의 형식으로 템플릿에
										작성해주세요
										<br /> ( ex {'{month}월 {day}일'} )
									</p>
								</div>
							</div>
						</div>
					</section>

					{/* 하단 버튼 영역 */}
					<footer className="flex flex-row justify-end pt-[16px]">
						<div className="flex flex-row gap-4">
							<ButtonComponent
								label="신청서 미리보기"
								onClicked={() => setModalOpen(true)}
								bgColor={colors.cienWhite}
								textColor={colors.cienGray100}
								width={'142px'}
								height={'40px'}
								design="border-[1px] border-cienGray-300 text-action-small font-action-small font-Medium"
							/>
							<ButtonComponent
								label="변경 취소"
								onClicked={() => {
									navigate('/cinderella');
								}}
								bgColor={colors.cienWhite}
								textColor={colors.cienRed}
								width={'142px'}
								height={'40px'}
								design="border-[1px] border-cienRed text-action-small font-action-small font-Medium"
							/>
							<ButtonComponent
								label="저장하기"
								onClicked={onSaveClicked}
								bgColor={
									textChanged
										? colors.cienNeonBlue500
										: colors.cienGray700
								}
								textColor={colors.cienWhite}
								width={'142px'}
								height={'40px'}
								design="text-action-small font-action-small font-Medium"
								disabled={!textChanged}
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

export default TemplatePage;
