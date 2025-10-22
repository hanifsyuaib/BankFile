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
import saveOverdraft from '../services/saveOverdraft'

import { notifyError, notifySuccess} from "@/commons/utils/toaster";
import * as Layouts from "@/commons/layouts";

const ModifiedFormCreateOverdraft = ({ 
	accountOption
 }) => {
  const { 
    control, 
    handleSubmit,
  } = useForm()
  
  
  
  
  const navigate = useNavigate()
  
  const create = (data) => {
    const cleanData = cleanFormData(data)
    saveOverdraft({
      ...cleanData,
    })
    .then(({ data: { data } }) => {
      navigate(`/overdraft`)
  	notifySuccess(`Save Overdraft berhasil!`);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  
  return (
	<div>
	  <Layouts.FormComponentLayout
		  title="Create Overdraft" 
		  onSubmit={handleSubmit(create)}
	
	    vas={[
		  ]}
	
		  formFields={[
			  
			  <Controller
			    key="overdraftLimit"
		        name="overdraftLimit"
		        control={control}
				rules={{ required: "Harap masukkan overdraft limit" }} 
		        render={({ field, fieldState }) => (
				  <InputField
		            label="Overdraft Limit"
		            placeholder="Masukkan overdraft limit"
					type="number"
		            fieldState={fieldState}
					{...field}
					isRequired={true}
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

export default ModifiedFormCreateOverdraft
