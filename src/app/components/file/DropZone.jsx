import Dropzone from "dropzone";
import { useEffect } from "react";
import "dropzone/dist/dropzone.css";
//temporary
export default function DropZone({ children }) {
  useEffect(() => {
    new Dropzone("#my-form", {
      maxFiles: 1,
      init: function () {
        this.on("addedfile", function (file) {
          if (this.files.length > 1) {
            this.removeFile(this.files[0]);
          }
          if (file.previewElement) {
          }
        });
      },
    });
  }, []);

  return (
    <form
      className="dropzone flex justify-center items-center w-[240px] h-[320px] border-2 border-dashed border-gray-300 rounded-lg"
      id="my-form"
      action="/"
    >
      <div className="dz-message text-center text-gray-500" data-dz-message>
        {children}
      </div>
    </form>
  );
}
