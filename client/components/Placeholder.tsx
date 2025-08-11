import { Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Construction, ArrowLeft } from "lucide-react";

interface PlaceholderProps {
  title: string;
  description: string;
  comingSoon?: boolean;
}

export default function Placeholder({ title, description, comingSoon = true }: PlaceholderProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-md mx-auto">
          <Card className="text-center">
            <CardContent className="p-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg mb-6">
                <Construction className="h-8 w-8 text-primary" />
              </div>
              
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                {title}
              </h1>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {description}
              </p>
              
              {comingSoon && (
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
                  <p className="text-sm text-primary font-medium">
                    🚀 Coming Soon! This feature is under development.
                  </p>
                </div>
              )}
              
              <div className="space-y-3">
                <p className="text-sm text-gray-500">
                  Want this page built? Continue prompting to add this functionality to your EventEase app.
                </p>
                
                <Link to="/">
                  <Button className="w-full">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Home
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
