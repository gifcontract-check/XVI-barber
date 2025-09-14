"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { getStyleRecommendations, type StyleRecommendationOutput } from "@/ai/flows/style-recommendation-engine";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles, Upload } from "lucide-react";

const styleFormSchema = z.object({
  photo: z.any().refine((files) => files?.length === 1, "Une photo est requise."),
  preferences: z.string().optional(),
});

type StyleFormValues = z.infer<typeof styleFormSchema>;

const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
});

export function StyleRecommendation() {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<StyleRecommendationOutput | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<StyleFormValues>({
    resolver: zodResolver(styleFormSchema),
  });

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: StyleFormValues) => {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const photoDataUri = await toBase64(data.photo[0]);
      const result = await getStyleRecommendations({
        photoDataUri,
        preferences: data.preferences,
      });
      setRecommendation(result);
    } catch (error) {
      console.error("Error getting style recommendations:", error);
      toast({
        variant: "destructive",
        title: "Erreur de l'IA",
        description: "Impossible d'obtenir une recommandation. Veuillez réessayer.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-stylist" className="py-20 sm:py-28 bg-secondary">
      <div className="container">
        <Heading description="Téléchargez une photo et laissez notre intelligence artificielle vous suggérer le style parfait.">
          Votre Styliste IA
        </Heading>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <Card>
            <CardHeader>
              <CardTitle>Obtenez votre recommandation</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="photo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Votre Photo</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-4">
                            <div className="shrink-0">
                              <div className="h-24 w-24 rounded-full bg-background flex items-center justify-center overflow-hidden border-2 border-primary/50">
                                {preview ? (
                                  <Image src={preview} alt="Aperçu" width={96} height={96} className="object-cover h-full w-full" />
                                ) : (
                                  <Upload className="h-8 w-8 text-muted-foreground" />
                                )}
                              </div>
                            </div>
                            <Input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                field.onChange(e.target.files);
                                handlePhotoChange(e);
                              }}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="preferences"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Préférences (Optionnel)</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Ex: 'Je cherche un style facile à entretenir', 'Je veux garder de la longueur sur le dessus'..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Générer ma recommandation
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <div className="min-h-[300px]">
            {isLoading && (
              <div className="flex flex-col items-center justify-center text-center h-full p-8 rounded-lg border border-dashed border-primary/30">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-semibold">Analyse en cours...</p>
                <p className="text-muted-foreground">Notre IA prépare votre style personnalisé.</p>
              </div>
            )}
            {recommendation && (
              <Card className="bg-card border-primary/20">
                <CardHeader>
                  <CardTitle className="text-primary">Votre Style Personnalisé</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg">Coupe de cheveux</h4>
                    <p className="text-muted-foreground">{recommendation.haircutRecommendation}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Style de barbe</h4>
                    <p className="text-muted-foreground">{recommendation.beardStyleRecommendation}</p>
                  </div>
                   <div>
                    <h4 className="font-semibold text-lg">Soins recommandés</h4>
                    <p className="text-muted-foreground">{recommendation.treatmentRecommendation}</p>
                  </div>
                  <div className="border-t border-primary/20 pt-4">
                    <h4 className="font-semibold text-lg">Pourquoi ce style ?</h4>
                    <p className="text-muted-foreground">{recommendation.reasoning}</p>
                  </div>
                </CardContent>
              </Card>
            )}
             {!isLoading && !recommendation && (
                <div className="flex flex-col items-center justify-center text-center h-full p-8 rounded-lg border border-dashed border-muted-foreground/30">
                    <Sparkles className="h-12 w-12 text-muted-foreground/50 mb-4" />
                    <p className="text-lg font-semibold text-muted-foreground">Votre future recommandation apparaîtra ici.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
