import { useForm } from "react-hook-form";
import type { CreateMessageDTO } from "../dto/create-message.dto";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import "./MessageForm.css";

const MessageConstants = {
  nameLength: {
    min: 2,
    max: 20,
  },
  messageLength: {
    min: 2,
    max: 100,
  },
  phoneRegex: /^(?:\+375\d{9}|80\d{9})$/,
};

const messageValidationSchema = z.object({
  name: z
    .string()
    .min(MessageConstants.nameLength.min, {
      message: `Name must be at least ${MessageConstants.nameLength.min} characters`,
    })
    .max(MessageConstants.nameLength.max, {
      message: `Name cannot exceed ${MessageConstants.nameLength.max} characters`,
    }),
  phone: z.string().regex(MessageConstants.phoneRegex, {
    message: "Enter valid phone number",
  }),
  message: z
    .string()
    .min(MessageConstants.messageLength.min, {
      message: `Message must be at least ${MessageConstants.messageLength.min} characters`,
    })
    .max(MessageConstants.messageLength.max, {
      message: `Message cannot exceed ${MessageConstants.messageLength.max} characters`,
    }),
});

interface MessageFormProps {
  onSubmit: (data: CreateMessageDTO) => Promise<void>;
  loading?: boolean;
}

export const MessageForm: React.FC<MessageFormProps> = ({
  onSubmit,
  loading,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<CreateMessageDTO>({
    resolver: zodResolver(messageValidationSchema),
    mode: "onChange",
  });

  const onFormSubmit = async (data: CreateMessageDTO) => {
    try {
      await onSubmit(data);
      reset();
    } catch {
      setError("root", {
        type: "manual",
        message: "send message error",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="message-form">
      <h2 className="message-form__title">Send message</h2>

      <div className="message-form__group">
        <label htmlFor="name" className="message-form__label">
          Name:
        </label>
        <input
          type="text"
          id="name"
          disabled={loading}
          {...register("name")}
          className={`message-form__input ${
            errors.name ? "message-form__input--error" : ""
          }`}
        />
        {errors.name && (
          <span className="message-form__error">{errors.name.message}</span>
        )}
      </div>
      <div className="message-form__group">
        <label htmlFor="phone" className="message-form__label">
          Phone:
        </label>
        <input
          type="tel"
          id="phone"
          disabled={loading}
          {...register("phone")}
          className={`message-form__input ${
            errors.phone ? "message-form__input--error" : ""
          }`}
        />
        {errors.phone && (
          <span className="message-form__error">{errors.phone.message}</span>
        )}
      </div>
      <div className="message-form__group">
        <label htmlFor="message" className="message-form__label">
          Message:
        </label>
        <textarea
          rows={4}
          id="message"
          disabled={loading}
          {...register("message")}
          className={`message-form__input ${
            errors.message ? "message-form__input--error" : ""
          }`}
        />
        {errors.message && (
          <span className="message-form__error">{errors.message.message}</span>
        )}
      </div>

      {errors.root && (
        <div className="message-form__root-error">{errors.root.message}</div>
      )}

      <div className="message-form__actions">
        <button
          type="submit"
          disabled={loading}
          className="message-form__submit-btn"
        >
          {loading ? "Sending..." : "Send message"}
        </button>
        <Link to="/" className="message-form__back-link">
          Back
        </Link>
      </div>
    </form>
  );
};
