/*
	Generated on 17/10/2025 by UI Generator PRICES-IDE
	https://amanah.cs.ui.ac.id/research/ifml-regen
	version 3.9.0
*/
import React from 'react';
import { Link, useNavigate } from "react-router";
import { useParams } from "@/commons/hooks/useParams"

import { useAuth } from '@/commons/auth';
import { Button, Modal,Spinner } from '@/commons/components';
import { isMobile } from '@/commons/utils/responsive';

import * as Layouts from "@/commons/layouts";

const OverdraftTable = ({ listOverdraft,
		 
		 
		 

	}) => {
  const { checkPermission } = useAuth();
  
  
  
  
  const navigate = useNavigate();
  const detail = async (overdraftItem) => {
    isMobile() && navigate();
  };
  
  
  return (
  <>
    <Layouts.ListComponentTableLayout
  	  items={[listOverdraft]}
  	  detail={detail}
  	  itemsAttrs={[
          {
            id: "idAccount",
            condition: "",
            label: "Id Account",
  		  featureName: "id_account",
            editable: false
          }
  ,
          {
            id: "balance",
            condition: "",
            label: "Balance",
  		  featureName: "balance",
            editable: false
          }
  ,
          {
            id: "overdraftLimit",
            condition: "isCurrency",
            label: "Overdraft Limit",
  		  featureName: "overdraftLimit",
            editable: false
          }
  ]}
        itemsEvents={(overdraftItem) => [
          
          
          
  ,
          
  <Link to={`/overdraft/delete/${id_account}`}>
    <Button
      size="sm"
      variant=
          "primary"
    >
      Delete
    </Button>
  </Link>
  
  
  ,
          
  <Link to={`/overdraft/update/${id_account}`}>
    <Button
      size="sm"
      variant=
          "primary"
    >
      Update
    </Button>
  </Link>
  
  
        ]}
  	/>
  </>
  )
};

export default OverdraftTable;
