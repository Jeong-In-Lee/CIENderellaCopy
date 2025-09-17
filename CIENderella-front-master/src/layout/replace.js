const replaceString = {
	month: '3',
	day: '8',
	next_month: '3',
	next_day: '9',
	writer: '홍길동',
	people: '3',
	reason: '다이아 승급전',
};
export const makeReplacement = (template) => {
	if (!template) return '';

	return template.replace(/{(.*?)}/g, (match, key) => {
		return replaceString[key] || match;
	});
};
