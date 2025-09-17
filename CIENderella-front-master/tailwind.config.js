/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{html,js}'],
	theme: {
		extend: {
			fontFamily: {
				'action-medium': ['Pretendard', 'Helvetica', 'sans-serif'],
				'action-small': ['Pretendard', 'Helvetica', 'sans-serif'],
				'body-medium': ['Pretendard', 'Helvetica', 'sans-serif'],
				'title-large': ['Pretendard', 'Helvetica', 'sans-serif'],
				'title-medium': ['Pretendard', 'Helvetica', 'sans-serif'],
				'title-small': ['Pretendard', 'Helvetica', 'sans-serif'],
			},
			fontSize: {
				'action-medium': '20px',
				'action-small': '16px',
				'body-medium': '12px',
				'title-large': '32px',
				'title-medium': '20px',
				'title-small': '16px',
			},
			fontWeight: {
				'action-medium': '500',
				'action-small': '500',
				'body-medium': '500',
				'title-large': '700',
				'title-medium': '700',
				'title-small': '700',
			},
			colors: {
				cienBlack: '#101010',
				cienBlue: {
					100: '#1D466C',
					300: '#326EAE',
					500: '#5E90C7',
					700: '#92B5DB',
					900: '#B7D5F4',
				},
				cienGray: {
					100: '#202020',
					300: '#404040',
					500: '#707070',
					700: '#A0A0A0',
					900: '#EFEFEF',
				},
				cienNeonBlue: {
					100: '#8A5DFE',
					300: '#2C74FE',
					500: '#0088FE',
					700: '#01ABFE',
					900: '#00DFFF',
				},
				cienRed: '#F74D5D',
				cienWhite: '#F0F0F0',
				backGroundColor: '#B7D5F4',
				clickedSideBar: '#0088FE',
				transpernt: 'transparent',
				dodgeBlue: '#1E90FF',
			},
		},
	},
	plugins: [],
};
