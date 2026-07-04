import View from './View';
import icons from 'url:../../img/icons.svg';

class PaginationView extends View {
  _parentEl = document.querySelector('.pagination');

  addHandlerClick(handler) {
    this._parentEl.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--inline');
      if (!btn) return;
      const pageNum = +btn.dataset.goto;
      handler(pageNum);
    });
  }

  _generateMarkup() {
    this._curPage = this._data.page;
    const numPages = Math.ceil(
      this._data.results.length / this._data.resultsPerPage,
    );

    // Page 1 and other pages
    if (this._curPage === 1 && numPages > 1) return this._generateMarkupRight();

    // Last Page
    if (this._curPage === numPages && numPages > 1)
      return this._generateMarkupLeft();

    // Other page
    if (this._curPage < numPages)
      return `
        ${this._generateMarkupLeft()}${this._generateMarkupRight()}`;

    // Page 1 and NO other page
    return '';
  }

  _generateMarkupLeft() {
    return `
        <button data-goto="${this._curPage - 1}" class="btn--inline pagination__btn--prev">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
            </svg>
            <span>Page ${this._curPage - 1}</span>
        </button>`;
  }

  _generateMarkupRight() {
    return `
        <button data-goto="${this._curPage + 1}" class="btn--inline pagination__btn--next">
            <span>Page ${this._curPage + 1}</span>
            <svg class="search__icon">
                <use href="${icons}#icon-arrow-right"></use>
            </svg>
        </button`;
  }
}

export default new PaginationView();
