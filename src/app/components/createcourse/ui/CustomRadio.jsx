import { useRadio, VisuallyHidden, cn } from "@nextui-org/react";

 const CustomRadio = (props) => {
  const {
    Component,
    children,
    description,
    getBaseProps,
    getWrapperProps,
    getInputProps,
    getLabelProps,
    getLabelWrapperProps,
    getControlProps,
  } = useRadio(props);

 
  return (
    <Component
      {...getBaseProps()}
      className={cn(
        "group inline-flex flex-1 data-[selected=true]:bg-[#bdf4c14f] items-center hover:opacity-70 active:opacity-50 justify-between flex-row tap-highlight-transparent",
        "max-w-[400px] cursor-pointer border-2 border-default rounded-md gap-4 p-[0.6rem]",
        "data-[selected=true]:border-[#0CC818] "
      )}
    >
      <VisuallyHidden>
        <input {...getInputProps()}  />
      </VisuallyHidden>
      <span {...getWrapperProps()} className="hidden">
        <span {...getControlProps()} />
      </span>
      <div {...getLabelWrapperProps()}>
        {children && <span {...getLabelProps()}>{children}</span>}
      </div>
    </Component>
  );
};

export default CustomRadio;