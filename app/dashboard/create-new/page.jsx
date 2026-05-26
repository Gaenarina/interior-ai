"use client";

import React, { useContext, useState } from "react";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../../../config/firebaseConfig";
import { db } from "../../../config/db";
import { Users } from "../../../config/schema";
import { UserDetailContext } from "../../_context/UserDetailContext";

import ImageSelection from "./_components/ImageSelection";
import RoomType from "./_components/RoomType";
import DesignType from "./_components/DesignType";
import AdditionalReq from "./_components/AdditionalReq";
import CustomLoading from "./_components/CustomLoading";
import AiOutputDialog from "./_components/AiOutputDialog";

function CreateNew() {
  const { user, isLoaded } = useUser();
  const { userDetail, setUserDetail } = useContext(UserDetailContext);

  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [aiOutputImage, setAiOutputImage] = useState();
  const [openOutputDialog, setOpenOutputDialog] = useState(false);
  const [orgImage, setOrgImage] = useState();

  const onHandleInputChange = (value, fieldName) => {
    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: value,
    }));
  };

  const saveRawImageToFirebase = async () => {
    const fileName = Date.now() + "_" + formData.image.name;
    const imageRef = ref(storage, "interior-ai/" + fileName);

    await uploadBytes(imageRef, formData.image);
    console.log("File Uploaded...");

    const downloadUrl = await getDownloadURL(imageRef);
    console.log("downloadUrl", downloadUrl);

    setOrgImage(downloadUrl);

    return downloadUrl;
  };

  const updateUserCredits = async () => {
    const result = await db
      .update(Users)
      .set({
        credits: userDetail?.credits - 1,
      })
      .returning({ id: Users.id });

    if (result) {
      setUserDetail((prev) => ({
        ...prev,
        credits: userDetail?.credits - 1,
      }));
    }

    return result[0].id;
  };

  const generateAIImage = async () => {
    if (!isLoaded) {
      alert("사용자 정보를 불러오는 중입니다.");
      return;
    }

    if (!user?.primaryEmailAddress?.emailAddress) {
      alert("로그인 사용자 이메일을 찾을 수 없습니다.");
      return;
    }

    if (!formData.image) {
      alert("이미지를 선택해주세요.");
      return;
    }

    if (!formData.roomType || !formData.designType) {
      alert("방 타입과 디자인 타입을 선택해주세요.");
      return;
    }

    try {
      setLoading(true);

      const rawImageUrl = await saveRawImageToFirebase();

      const result = await axios.post("/api/interior-ai", {
        imageUrl: rawImageUrl,
        roomType: formData.roomType,
        designType: formData.designType,
        additionalReq: formData.additionalReq || "",
        userEmail: user.primaryEmailAddress.emailAddress,
      });

      setAiOutputImage(result.data.result);
      await updateUserCredits();

      setOpenOutputDialog(true);

      console.log("result", result.data);
    } catch (error) {
      console.log("Generate AI Image Error:", error);
      alert("이미지 생성 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2
        style={{
          color: "purple",
          fontWeight: "bold",
          fontSize: "2.5rem",
          textAlign: "center",
        }}
      >
        Create AI Interior
      </h2>

      {loading ? (
        <CustomLoading />
      ) : (
        <div className="grid grid-cols-2 gap-8 p-6">
          <div>
            <ImageSelection
              selectedFile={(value) => onHandleInputChange(value, "image")}
            />
          </div>

          <div>
            <RoomType
              selectedRoomType={(value) =>
                onHandleInputChange(value, "roomType")
              }
            />

            <DesignType
              selectedDesignType={(value) =>
                onHandleInputChange(value, "designType")
              }
            />

            <AdditionalReq
              additionalReqInput={(value) =>
                onHandleInputChange(value, "additionalReq")
              }
            />

            <button
              className="btn btn-primary w-full mt-5"
              onClick={generateAIImage}
            >
              Generate
            </button>

            <p className="text-gray-500 text-sm mt-2">
              Each generation costs one credit
            </p>
          </div>
        </div>
      )}

      <AiOutputDialog
        openDialog={openOutputDialog}
        setOpenDialog={setOpenOutputDialog}
        orgImage={orgImage}
        aiImage={aiOutputImage}
      />
    </div>
  );
}

export default CreateNew;