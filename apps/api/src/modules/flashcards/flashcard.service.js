const MAX_POSTGRES_INTEGER = 2147483647;

function validateCreateFlashcardInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      ok: false,
      errors: { body: 'The body should be an object.'}
    };
  }

  const errors = {};
  const front = typeof input.front === 'string' ? input.front.trim() : '';

  if (!front) {
    errors.front = 'front is required.';
  }

  const back = typeof input.back === 'string' ? input.back.trim() : '';

  if (!back) {
    errors.back = 'back is required.';
  }

  const deckId = input.deckId;

  if (
    !Number.isInteger(deckId) ||
    deckId <= 0 ||
    deckId > MAX_POSTGRES_INTEGER
  ) {
    errors.deckId = 'deckId must be a positive integer.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: { front, back, deckId },
  };
}

function validateId(idInput) {
  const id =
    typeof idInput === 'string' && /^\d+$/.test(idInput)
      ? Number(idInput)
      : idInput;

  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    id > MAX_POSTGRES_INTEGER
  ) {
    return {
      ok: false,
      errors: { id: 'id must be a positive integer.' },
    };
  }

  return { ok: true, value: id };
}

export function createFlashcardService({ flashcardRepository }) {
  return {
    async create(input) {
      const validation = validateCreateFlashcardInput(input);

      if (!validation.ok) {
        return validation;
      }

      const flashcard = await flashcardRepository.create(validation.value);

      return { ok: true, data: flashcard };
    },

    list() {
      return flashcardRepository.findAll();
    },

    async findByDeckId(input) {
      const validation = validateId(input);

      if (!validation.ok) {
        return validation;
      }

      const flashcards = await flashcardRepository.findByDeckId({
        deckId: validation.value,
      });

      if (!flashcards) {
        return { ok: false, notFound: true };
      }

      return { ok: true, data: flashcards };
    },

    async findById(input) {
      const validation = validateId(input);

      if (!validation.ok) {
        return validation;
      }

      const flashcard = await flashcardRepository.findById({
        id: validation.value,
      });

      if (!flashcard) {
        return { ok: false, notFound: true };
      }

      return { ok: true, data: flashcard };
    },

    async update(idInput, input) {
      const idValidation = validateId(idInput);

      if (!idValidation.ok) {
        return idValidation;
      }

      const validation = validateCreateFlashcardInput(input);

      if (!validation.ok) {
        return validation;
      }

      const updatedFlashcard = await flashcardRepository.update({
        ...validation.value,
        id: idValidation.value,
      });

      if(!updatedFlashcard) {
        return { ok: false, notFound: true };
      }

      return { ok: true, data: updatedFlashcard };
    },

    async delete(idInput) {
      const idValidation = validateId(idInput);

      if (!idValidation.ok) {
        return idValidation;
      }

      const deletedFlashcard = await flashcardRepository.delete({ id: idValidation.value });

      if (!deletedFlashcard) {
        return { ok: false, notFound: true };
      }

      return { ok: true, data: deletedFlashcard };
    },
  };
}
