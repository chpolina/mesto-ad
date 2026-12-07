/*
  Файл index.js является точкой входа в наше приложение
  и только он должен содержать логику инициализации приложения.
*/

import { initialCards } from "./cards.js";
import {
  createCardElement,
  deleteCard,
  likeCard,
} from "./components/card.js";
import {
  openModalWindow,
  closeModalWindow,
  setCloseModalWindowEventListeners,
} from "./components/modal.js";
import {
  enableValidation,
  clearValidation,
} from "./components/validation.js";

// Настройки валидации
const validationSettings = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

// Включение валидации всех форм
enableValidation(validationSettings);

// DOM-элементы
const placesWrap = document.querySelector(".places__list");

const profileFormModalWindow = document.querySelector(".popup_type_edit");
const profileForm = profileFormModalWindow.querySelector(".popup__form");
const profileTitleInput = profileForm.querySelector(
  ".popup__input_type_name"
);
const profileDescriptionInput = profileForm.querySelector(
  ".popup__input_type_description"
);

const cardFormModalWindow = document.querySelector(".popup_type_new-card");
const cardForm = cardFormModalWindow.querySelector(".popup__form");
const cardNameInput = cardForm.querySelector(
  ".popup__input_type_card-name"
);
const cardLinkInput = cardForm.querySelector(
  ".popup__input_type_url"
);

const imageModalWindow = document.querySelector(".popup_type_image");
const imageElement = imageModalWindow.querySelector(".popup__image");
const imageCaption = imageModalWindow.querySelector(".popup__caption");

const openProfileFormButton = document.querySelector(
  ".profile__edit-button"
);
const openCardFormButton = document.querySelector(
  ".profile__add-button"
);

const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const profileAvatar = document.querySelector(".profile__image");

const avatarFormModalWindow = document.querySelector(
  ".popup_type_edit-avatar"
);
const avatarForm = avatarFormModalWindow.querySelector(".popup__form");
const avatarInput = avatarForm.querySelector(
  ".popup__input_type_avatar"
);

// Открытие полноразмерного изображения
const handlePreviewPicture = ({ name, link }) => {
  imageElement.src = link;
  imageElement.alt = name;
  imageCaption.textContent = name;

  openModalWindow(imageModalWindow);
};

// Отправка формы редактирования профиля
const handleProfileFormSubmit = (evt) => {
  evt.preventDefault();

  profileTitle.textContent = profileTitleInput.value;
  profileDescription.textContent = profileDescriptionInput.value;

  closeModalWindow(profileFormModalWindow);
};

// Отправка формы изменения аватара
const handleAvatarFormSubmit = (evt) => {
  evt.preventDefault();

  profileAvatar.style.backgroundImage = `url(${avatarInput.value})`;

  avatarForm.reset();
  clearValidation(avatarForm, validationSettings);

  closeModalWindow(avatarFormModalWindow);
};

// Отправка формы добавления карточки
const handleCardFormSubmit = (evt) => {
  evt.preventDefault();

  placesWrap.prepend(
    createCardElement(
      {
        name: cardNameInput.value,
        link: cardLinkInput.value,
      },
      {
        onPreviewPicture: handlePreviewPicture,
        onLikeIcon: likeCard,
        onDeleteCard: deleteCard,
      }
    )
  );

  cardForm.reset();
  clearValidation(cardForm, validationSettings);

  closeModalWindow(cardFormModalWindow);
};

// Обработчики отправки форм
profileForm.addEventListener("submit", handleProfileFormSubmit);
cardForm.addEventListener("submit", handleCardFormSubmit);
avatarForm.addEventListener("submit", handleAvatarFormSubmit);

// Открытие формы редактирования профиля
openProfileFormButton.addEventListener("click", () => {
  profileTitleInput.value = profileTitle.textContent;
  profileDescriptionInput.value = profileDescription.textContent;

  clearValidation(profileForm, validationSettings);

  openModalWindow(profileFormModalWindow);
});

// Открытие формы изменения аватара
profileAvatar.addEventListener("click", () => {
  avatarForm.reset();
  clearValidation(avatarForm, validationSettings);

  openModalWindow(avatarFormModalWindow);
});

// Открытие формы добавления карточки
openCardFormButton.addEventListener("click", () => {
  cardForm.reset();
  clearValidation(cardForm, validationSettings);

  openModalWindow(cardFormModalWindow);
});

// Отображение предустановленных карточек
initialCards.forEach((data) => {
  placesWrap.append(
    createCardElement(data, {
      onPreviewPicture: handlePreviewPicture,
      onLikeIcon: likeCard,
      onDeleteCard: deleteCard,
    })
  );
});

// Настройка обработчиков закрытия модальных окон
const allPopups = document.querySelectorAll(".popup");

allPopups.forEach((popup) => {
  setCloseModalWindowEventListeners(popup);
});
