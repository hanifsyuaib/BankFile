import useAppearance from "@/commons/appearance/useAppearance";
import React, { forwardRef, useState } from "react";
import PropTypes from "prop-types";
import { INPUT_CLASSNAMES } from "./variants";

const MultiFileInputField = forwardRef(function MultiFileInputField(props, ref) {
  const {
    label,
    className = "",
    kit,
    defaultValue,
    fieldState,
    ...rest
  } = props;

  const interfaceKit = useAppearance();
  const inputStyle = (kit ?? interfaceKit).input;
  const inputVariant = INPUT_CLASSNAMES[inputStyle];

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);

  const isImageFile = (file) =>
    file instanceof File
      ? file.type.startsWith("image/")
      : /\.(jpe?g|png|gif)$/i.test(file);

  const getImage = (image) =>
    image instanceof File ? URL.createObjectURL(image) : image;

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (rest.defaultValue) delete rest.defaultValue;
  if (rest.value) delete rest.value;

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const updated = [...selectedFiles, ...files];
    setSelectedFiles(updated);

    props.onChange(updated);
  };

  const handleDeleteFile = (index) => {
    const updated = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updated);
    props.onChange(updated);
  };

  const renderHiddenInputs = () =>
    selectedFiles.map((file, i) => (
      <input
        key={i}
        type="hidden"
        name={`multifile[${i}]`}
        value=""
        data-file={file.name}
      />
    ));

  return (
    <div className="form-control break-inside-avoid">
      {label && (
        <label className="label label-text justify-start">
          {label}
          {props.isRequired && (
            <font className="ml-1" color="red">
              *
            </font>
          )}
        </label>
      )}

      {selectedFiles.length > 0 && (
        <div className="flex flex-col gap-2 mb-3">
          {selectedFiles.map((file, index) => (
            <div
              key={index}
              className="flex justify-between items-center border rounded p-2 bg-base-200"
            >
              <div className="flex flex-col text-sm w-2/3">
                <span className="font-medium truncate">{file.name}</span>
                <span className="text-xs text-gray-500">
                  {formatSize(file.size)}
                </span>
              </div>

              <div className="flex gap-2">
                {isImageFile(file) && (
                  <button
                    type="button"
                    onClick={() => setPreviewImage(getImage(file))}
                    className="btn btn-xs btn-outline btn-info"
                  >
                    Preview
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleDeleteFile(index)}
                  className="btn btn-xs btn-outline btn-error"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <input
        className={`file-input w-full ${inputVariant} ${
          fieldState?.error && "input-error"
        } ${className}`}
        ref={ref}
        type="file"
        {...rest}
        onChange={handleFileChange}
        multiple
      />

      {/* Hidden virtual single file fields */}
      {renderHiddenInputs()}

      {fieldState?.error && (
        <label className="label label-text text-error">
          {fieldState.error.message}
        </label>
      )}

      {previewImage && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="relative bg-white rounded-lg shadow-lg p-4 max-w-xl">
            <button
              className="absolute top-2 right-2 btn btn-sm btn-error"
              onClick={() => setPreviewImage(null)}
            >
              ✕
            </button>
            <img
              src={previewImage}
              alt="Preview"
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
});

MultiFileInputField.propTypes = {
  label: PropTypes.string,
  className: PropTypes.string,
  kit: PropTypes.object,
  defaultValue: PropTypes.arrayOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(File)])
  ),
  fieldState: PropTypes.shape({
    error: PropTypes.shape({
      message: PropTypes.string,
    }),
  }),
  onChange: PropTypes.func.isRequired,
  isRequired: PropTypes.bool,
};

export default MultiFileInputField;
