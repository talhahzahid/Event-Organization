const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
    });
    if (!result.success) {
      const zodErrors = result.error?.errors || result.error?.issues || [];
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: zodErrors.map((err) => ({
          field: err.path?.join("."),
          message: err.message,
        })),
      });
    }

    req.body = result.data.body;
    next();
  };
};

export default validate;
