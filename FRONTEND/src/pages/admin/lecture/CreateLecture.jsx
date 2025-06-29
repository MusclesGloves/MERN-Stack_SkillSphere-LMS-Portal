import React, { useEffect } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCreateLectureMutation, useGetCourseLectureQuery } from '../../../features/api/courseApi';
import { toast } from 'sonner';
import Lecture from './Lecture';


const CreateLecture = () => {

    const [lectureTitle, setLectureTitle] = React.useState("");

    const params = useParams();
    const courseId = params.courseId;

    // const isLoading = false;
    const navigate = useNavigate();

    const [createLecture, { data, isLoading, isSuccess, error }] = useCreateLectureMutation();

    const { data: lectureData, isLoading: lectureLoading, isError: lectureError, refetch } = useGetCourseLectureQuery(courseId);

    const createLectureHandler = async () => {
        await createLecture({ lectureTitle, courseId });
    }

    useEffect(() => {

        if (isSuccess) {
            refetch();
            toast.success(data.message);
        }

        if (error) {
            toast.error(error.data.message);
        }

    }, [isSuccess, error])

    console.log(lectureData)


    return (
        <div className='flex-1 mx-10'>
            <div className='mb-4'>
                <h1 className='font-bold text-xl'>Lets add lectures, add some basic details for your new lecture</h1>
                <p className='text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae pariatur neque aspernatur consectetur corrupti, velit dolorem. Eius eligendi debitis, dicta blanditiis ullam eveniet ad ducimus omnis similique nam maiores dolores.</p>
            </div>
            <div className='space-y-4'>
                <div className='space-y-2'>
                    <Label>Title</Label>
                    <Input type="text" value={lectureTitle} onChange={(e) => setLectureTitle(e.target.value)} placeholder="Your Title Name" />
                </div>
                <div className='flex items-center gap-2'>
                    <Button variant="outline" onClick={() => navigate(`/admin/course/${courseId}`)}>Back to course</Button>
                    <Button disabled={isLoading} onClick={createLectureHandler}>
                        {isLoading ? (
                            <>
                                <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                Please wait
                            </>
                        ) : "Create lecture"
                        }
                    </Button>
                </div>
                <div className='mt-10'>
                    {
                        lectureLoading ? (<p>Loading lecture...</p>) : lectureError ? (<p>Failed to load lectures.</p>) :  lectureData.lectures.length === 0 ? ( <p>No lecture available</p> ) : ( lectureData.lectures.map((lecture, index) => (
                            <Lecture key={lecture._id} lecture={lecture} courseId={courseId} index={index} />
                        )))
                    }
                </div>
            </div>
        </div>
    )
}

export default CreateLecture