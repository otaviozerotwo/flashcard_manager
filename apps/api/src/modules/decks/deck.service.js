const MAX_POSTGRES_INTEGER = 2147483647;

function normalizeSubject(value) {
  return value
    .trim()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toUpperCase();
}

function validateCreateDeckInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      ok: false,
      errors: { body: 'The body should be an object.'}
    };
  }

  const errors = {};
  const name = typeof input.name === 'string' ? input.name.trim() : '';

  if (!name) {
    errors.name = 'name is required.';
  } else if (name.length > 120) {
    errors.name = 'The name must have a maximum of 120 characters.' 
  }

  let description = null;

  if (input.description != null) {
    if (typeof input.description !== 'string') {
      errors.description = 'The description should be a text.';
    } else {
      description = input.description.trim() || null;

      if (description && description.length > 1000) {
        errors.description = 'The description must have a maximum of 1000 characters.';
      }
    }
  }

  const subject = typeof input.subject === 'string' ? normalizeSubject(input.subject) : '';

  if (!subject) {
    errors.subject = 'subject is required.';
  } else if (subject.length > 120) {
    errors.subject = 'The subject must have a maximum of 120 characters.' 
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: { name, description, subject },
  };
}

function validateDeckId(idInput) {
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

function validateUpdateDeckInput(input) {
  const validation = validateCreateDeckInput(input);

  if (!validation.ok) {
    return validation;
  }

  if (!Object.hasOwn(input, 'description')) {
    return {
      ok: false,
      errors: { description: 'description is required' },
    };
  }

  return validation;
}

export function createDeckService({ deckRepository }) {
  return {
    async create(input) {
      const validation = validateCreateDeckInput(input);

      if (!validation.ok) {
        return validation;
      }

      const deck = await deckRepository.create(validation.value);

      return { ok: true, data: deck };
    },

    list() {
      return deckRepository.findAll();
    },

    async findById(input) {
      const validation = validateDeckId(input);

      if (!validation.ok) {
        return validation;
      }

      const deck = await deckRepository.findById({
        id: validation.value,
      });

      if (!deck) {
        return { ok: false, notFound: true };
      }

      return { ok: true, data: deck };
    },

    async update(idInput, input) {
      const idValidation = validateDeckId(idInput);

      if (!idValidation.ok) {
        return idValidation;
      }
      const validation = validateUpdateDeckInput(input);

      if (!validation.ok) {
        return validation;
      }

      const updatedDeck = await deckRepository.update({ 
        ...validation.value, 
        id: idValidation.value, 
      });

      if (!updatedDeck) {
        return { ok: false, notFound: true };
      }

      return { ok: true, data: updatedDeck };
    },

    async delete(idInput) {
      const idValidation = validateDeckId(idInput);

      if (!idValidation.ok) {
        return idValidation;
      }

      const deletedDeck = await deckRepository.delete({ id: idValidation.value });

      if (!deletedDeck) {
        return { ok: false, notFound: true };
      }

      return { ok: true, data: deletedDeck };
    }
  };
}