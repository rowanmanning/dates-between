export function* datesBetween(startDate = new Date(), endDate = startDate) {
	const current = cloneDate(startDate);
	while (current <= endDate) {
		yield cloneDate(current);
		current.setDate(current.getDate() + 1);
	}
}

function cloneDate(date: Date) {
	return new Date(date.valueOf());
}
