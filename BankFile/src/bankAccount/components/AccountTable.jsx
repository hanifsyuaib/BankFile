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

const AccountTable = ({ listAccount,
		 
		 
		 

	}) => {
  const { checkPermission } = useAuth();
  
  
  
  
  const navigate = useNavigate();
  const detail = async (accountItem) => {
    isMobile() && navigate(`/account/details/${accountItem.id_account}`
    );
  };
  
  
  return (
  <>
    <Layouts.ListComponentTableLayout
  	  items={[listAccount]}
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
            condition: "isCurrency",
            label: "Balance",
  		  featureName: "balance",
            editable: false
          }
  ]}
        itemsEvents={(accountItem) => [
          
          <Link to={`/account/details/${accountItem.id_account}`}>
            <Button
              size="sm"
              variant=
                  "primary"
            >
              Details
            </Button>
          </Link>
          
          
  ,
          
  <Link to={`/account/update/${accountItem.id_account}`}>
    <Button
      size="sm"
      variant=
          "primary"
    >
      Update
    </Button>
  </Link>
  
  
  ,
          
  <Link to={``}>
    <Button
      size="sm"
      variant=
          "primary"
    >
      Delete
    </Button>
  </Link>
  
  
        ]}
  	/>
  </>
  )
};

export default AccountTable;
