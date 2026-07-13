import React, { useState } from "react";
import { toast } from "react-toastify";
import apiRequest from "../../../utils/apiRequest";

export default function ContactLeadModal({ productId, onClose, langCntnt }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState(null);

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors(null);

    apiRequest
      .submitProductLead({
        product_id: productId,
        ...formData,
      })
      .then((res) => {
        setLoading(false);
        toast.success(res.data && res.data.message);
        onClose();
      })
      .catch((err) => {
        setLoading(false);
        if (err.response && err.response.data.errors) {
          setErrors(err.response.data.errors);
        } else {
          toast.error(
            err.response && err.response.data.message
              ? err.response.data.message
              : "Something went wrong"
          );
        }
      });
  };

  // Prevent clicks inside modal from closing it
  const stopPropagation = (e) => {
    e.stopPropagation();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 transition-opacity duration-300"
    >
      <div
        onClick={stopPropagation}
        className="bg-white rounded-lg shadow-xl w-[90%] md:w-[500px] overflow-hidden transform transition-all duration-300 scale-100"
      >
        <div className="flex justify-between items-center bg-gray-50 border-b p-4">
          <h3 className="text-lg font-semibold text-qblack">
            Contactar al Vendedor
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre y Apellido <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInput}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-qgreen focus:border-qgreen"
              required
            />
            {errors && errors.name && (
              <span className="text-xs text-red-500 mt-1 block">
                {errors.name[0]}
              </span>
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Correo Electrónico <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInput}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-qgreen focus:border-qgreen"
              required
            />
            {errors && errors.email && (
              <span className="text-xs text-red-500 mt-1 block">
                {errors.email[0]}
              </span>
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Teléfono (Opcional)
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInput}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-qgreen focus:border-qgreen"
            />
            {errors && errors.phone && (
              <span className="text-xs text-red-500 mt-1 block">
                {errors.phone[0]}
              </span>
            )}
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mensaje (Opcional)
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInput}
              rows="3"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-qgreen focus:border-qgreen"
              placeholder="Estoy interesado en este producto y me gustaría más información..."
            ></textarea>
            {errors && errors.message && (
              <span className="text-xs text-red-500 mt-1 block">
                {errors.message[0]}
              </span>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-qgreen text-white px-6 py-2 rounded-md font-semibold hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              {loading ? "Enviando..." : "Enviar Mensaje"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
