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
    errors.name = 'The name is required.';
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

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: { name, description },
  };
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
  };
}