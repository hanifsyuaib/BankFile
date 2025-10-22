/*
	Generated on 17/10/2025 by UI Generator PRICES-IDE
	https://amanah.cs.ui.ac.id/research/ifml-regen
	version 3.9.0
*/
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router";
import {
  Button,
  Form,
  SelectionField,
  MultiSelectionField,
  InputField,
  MultiSelectField,
  RadioInputField,
  TextAreaField,
  RichTextField,
  VisualizationAttr,
  Spinner,
  FileInputField,
  MultiFileInputField,
  
} from "@/commons/components";
import {
  ALLOWED_PERMISSIONS,
  findAllowedPermission,
} from "@/commons/constants/allowedPermission";
import cleanFormData from "@/commons/utils/cleanFormData";
import saveAccount from '../services/saveAccount'

import { notifyError, notifySuccess} from "@/commons/utils/toaster";
import * as Layouts from "@/commons/layouts";

const FormCreateAccount = ({ 
 }) => {
  const { 
    control, 
    handleSubmit,
  } = useForm()
  
  
  
  
  const navigate = useNavigate()
  
  const create = (data) => {
    const cleanData = cleanFormData(data)
    saveAccount({
      ...cleanData,
    })
    .then(({ data: { data } }) => {
      navigate(`/account`)
  	notifySuccess(`Save Account berhasil!`);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  
  return (
	<div>
	  <Layouts.FormComponentLayout
		  title="Create Account" 
		  onSubmit={handleSubmit(create)}
	
	    vas={[
		  ]}
	
		  formFields={[
			  
			  <Controller
			    key="id_account"
		        name="id_account"
		        control={control}
				rules={{ required: "Harap masukkan id account" }} 
		        render={({ field, fieldState }) => (
				  <InputField
		            label="Id Account"
		            placeholder="Masukkan id account"
					type="number"
		            fieldState={fieldState}
					{...field}
					isRequired={true}
		          />
		        )}
		      />
	,
			  
			  <Controller
			    key="balance"
		        name="balance"
		        control={control}
				rules={{ required: "Harap masukkan balance" }} 
		        render={({ field, fieldState }) => (
				  <InputField
		            label="Balance"
		            placeholder="Masukkan balance"
					type="number"
		            fieldState={fieldState}
					{...field}
					isRequired={true}
		          />
		        )}
		      />
	,
			    
				<Controller
					key="file"
					name="file"
					control={control}
					render={({ field, fieldState }) => (
				    <FileInputField
				      label="Upload File"
				      placeholder="Masukkan upload file"
					  	fieldState={fieldState}
						  {...field}
						  isRequired={false}
				    />
				  )}
				/>
		  ,
		  		<Controller
					key="multifile"
					name="multifile"
					control={control}
					render={({ field, fieldState }) => (
				    <MultiFileInputField
				      label="Upload Multiple File"
				      placeholder="Masukkan upload mutilple file"
					  	fieldState={fieldState}
						  {...field}
						  isRequired={false}
				    />
				  )}
				/>
		  ,
	
		  ]}
	
		  itemsEvents={[
				<Button key="Create" type="submit" variant="primary">Create</Button>
	    ]}
	  />
	    
	</div>
  )
}

export default FormCreateAccount
