const comicPages = [
	'ch1pg1.html',
	'ch1pg2.html',
	'ch2pg1.html',
];

const getCurrentPageFile = () => {
	const path = window.location.pathname;
	const file = path.substring(path.lastIndexOf('/') + 1);
	return file || 'index.html';
};

const updateComicNavigation = () => {
	const currentPage = getCurrentPageFile();
	const currentIndex = comicPages.indexOf(currentPage);
	const firstLink = document.querySelector('.first-page a');
	const previousLink = document.querySelector('.previous-page a');
	const nextLink = document.querySelector('.next-page a');
	const lastLink = document.querySelector('.last-page a');

	const setNav = (linkElement, targetPage) => {
		if (!linkElement) return;
		if (typeof targetPage === 'string') {
			linkElement.href = targetPage;
			linkElement.parentElement.style.display = '';
		} else {
			linkElement.parentElement.style.display = 'none';
		}
	};

	setNav(firstLink, comicPages[0]);
	setNav(previousLink, currentIndex > 0 ? comicPages[currentIndex - 1] : null);
	setNav(nextLink, currentIndex >= 0 && currentIndex < comicPages.length - 1 ? comicPages[currentIndex + 1] : null);
	setNav(lastLink, comicPages[comicPages.length - 1]);
};

const initializeKeyboardNavigation = () => {
	document.addEventListener('keydown', function (event) {
		if (event.key === 'ArrowLeft') {
			const previousLink = document.querySelector('.previous-page a');
			if (previousLink) {
				previousLink.click();
			}
		} else if (event.key === 'ArrowRight') {
			const nextLink = document.querySelector('.next-page a');
			if (nextLink) {
				nextLink.click();
			}
		}
	});
};

window.addEventListener('DOMContentLoaded', () => {
	updateComicNavigation();
	initializeKeyboardNavigation();
});