import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useFormStore = create(
  persist(
    (set, get) => ({
      formId: null,
      currentStage: 0,
      formData: {
        stage1: {},
        stage2: {},
        stage3: {},
        stage4: {},
        stage5: {},
      },

      setFormId: (id) => set({ formId: id }),

      setStageData: (stage, data) =>
        set((state) => ({
          formData: { ...state.formData, [stage]: data },
        })),

      setCurrentStage: (stage) => set({ currentStage: stage }),

      updateFromServer: (formDto) => {
        set({
          formId: formDto.id,
          currentStage: formDto.currentStage,
          formData: {
            stage1: {
              firstName: formDto.firstName,
              lastName: formDto.lastName,
              email: formDto.email,
              phone: formDto.phone,
              dateOfBirth: formDto.dateOfBirth,
            },
            stage2: {
              addressLine1: formDto.addressLine1,
              addressLine2: formDto.addressLine2,
              city: formDto.city,
              state: formDto.state,
              pinCode: formDto.pinCode,
              country: formDto.country,
            },
            stage3: {
              jobTitle: formDto.jobTitle,
              company: formDto.company,
              experience: formDto.experience,
              skills: formDto.skills,
              linkedinUrl: formDto.linkedinUrl,
            },
            stage4: {},
            stage5: {
              termsAccepted: formDto.termsAccepted,
              additionalNotes: formDto.additionalNotes,
            },
          },
        });
      },

      resetForm: () =>
        set({
          formId: null,
          currentStage: 0,
          formData: { stage1: {}, stage2: {}, stage3: {}, stage4: {}, stage5: {} },
        }),
    }),
    { name: 'cx-form' }
  )
);
