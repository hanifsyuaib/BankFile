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
  
  
} from "@/commons/components";
import {
  ALLOWED_PERMISSIONS,
  findAllowedPermission,
} from "@/commons/constants/allowedPermission";
import cleanFormData from "@/commons/utils/cleanFormData";
import updateAccount from '../services/updateAccount'

import { notifyError, notifySuccess} from "@/commons/utils/toaster";
import * as Layouts from "@/commons/layouts";

const FormUpdateAccount = ({ 
	updateAccount
 }) => {
  const { 
    control, 
    handleSubmit,
  } = useForm({ defaultValues: updateAccount })
  
  
  
  
  const navigate = useNavigate()
  
  const update = (data) => {
    const cleanData = cleanFormData(data)
    updateAccount({
      ...cleanData,
    })
    .then(({ data: { data } }) => {
     navigate(`/account`)
  	notifySuccess(`Update Account berhasil!`);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  
  return (
	<div>
	  <Layouts.FormComponentLayout
		  title="Update Account" 
		  onSubmit={handleSubmit(update)}
	
	    vas={[
		  ]}
	
		  formFields={[
			  
			  <Controller
			    key="balance"
		        name="balance"
		        control={control}
		        render={({ field, fieldState }) => (
				  <InputField
		            label="Balance"
		            placeholder="Masukkan balance"
					type="number"
		            defaultValue={updateAccount.balance}	            fieldState={fieldState}
					{...field}
					isRequired={false}
		          />
		        )}
		      />
		  ,
	
		  ]}
	
		  itemsEvents={[
				<Button key="Update" type="submit" variant="primary">Update</Button>
	    ]}
	  />
	    
	</div>
  )
}

export default FormUpdateAccount
