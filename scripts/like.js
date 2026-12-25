document.querySelectorAll('.card').forEach((card) => {
  const heart = card.querySelector('.like-icon');
  const iconButton = card.querySelector('.card__icon-button');
  const likeButton = card.querySelector('.card__like-button');
  let timer;
  function toggleIsLiked() {
    const liked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(liked));
    likeButton.setAttribute('aria-pressed', String(liked));
    clearTimeout(timer);
    timer = setTimeout(() => {
      likeButton.querySelector('.button__text').textContent = liked ? 'Unlike' : 'Like';
    }, 500);
  }
  iconButton.addEventListener('click', toggleIsLiked);
  likeButton.addEventListener('click', toggleIsLiked);
});
